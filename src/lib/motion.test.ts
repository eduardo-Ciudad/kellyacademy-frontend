import { describe, expect, it } from 'vitest';
import {
  FLICK_VELOCITY_THRESHOLD,
  nearestSnap,
  project,
  recentVelocity,
  reducedMotionFade,
  rubberband,
  shouldDismissSheet,
  springFlick,
  springMove,
  springSnap,
  VELOCITY_WINDOW_MS,
} from '@/lib/motion';

describe('presets de movimento', () => {
  it('mantém movimentos comuns criticamente amortecidos', () => {
    expect(springMove).toEqual({
      type: 'spring',
      bounce: 0,
      duration: 0.4,
    });
    expect(springSnap).toEqual({
      type: 'spring',
      bounce: 0,
      duration: 0.3,
    });
  });

  it('reserva bounce para flick e oferece fade de movimento reduzido', () => {
    expect(springFlick.bounce).toBeGreaterThan(0);
    expect(reducedMotionFade).toEqual({ duration: 0.12, ease: 'linear' });
  });

  it('expõe os limiares de gesto', () => {
    expect(FLICK_VELOCITY_THRESHOLD).toBe(300);
    expect(VELOCITY_WINDOW_MS).toBe(80);
  });
});

describe('rubberband', () => {
  it('mantém zero na origem', () => {
    expect(rubberband(0, 400)).toBe(0);
  });

  it('aplica resistência progressiva preservando a direção', () => {
    expect(rubberband(100, 400)).toBeCloseTo(48.3516, 4);
    expect(rubberband(-100, 400)).toBeCloseTo(-48.3516, 4);
  });

  it('fica abaixo do overshoot em módulo', () => {
    expect(Math.abs(rubberband(100, 400))).toBeLessThan(100);
    expect(Math.abs(rubberband(-100, 400))).toBeLessThan(100);
  });

  it('oferece resistência crescente', () => {
    const positions = [0, 100, 200, 300].map((overshoot) =>
      rubberband(overshoot, 400),
    );
    const increments = positions.slice(1).map((position, index) => {
      return position - positions[index];
    });

    expect(increments[1]).toBeLessThan(increments[0]);
    expect(increments[2]).toBeLessThan(increments[1]);
  });

  it('nunca alcança a dimensão', () => {
    expect(rubberband(Number.MAX_VALUE, 400)).toBeLessThan(400);
    expect(rubberband(-Number.MAX_VALUE, 400)).toBeGreaterThan(-400);
  });

  it('retorna zero para dimensão inválida', () => {
    expect(rubberband(100, 0)).toBe(0);
    expect(rubberband(100, -1)).toBe(0);
  });
});

describe('project', () => {
  it('mantém zero na origem', () => {
    expect(project(0)).toBe(0);
  });

  it('projeta a velocidade com desaceleração exponencial', () => {
    expect(project(1000)).toBeCloseTo(499, 8);
    expect(project(-1000, 0.99)).toBeCloseTo(-99, 8);
  });

  it('é linear em relação à velocidade', () => {
    expect(project(600)).toBeCloseTo(project(300) * 2, 8);
  });

  it('projeta menos com desaceleração 0.99 do que com 0.998', () => {
    expect(project(1000, 0.99)).toBeLessThan(project(1000, 0.998));
  });
});

describe('shouldDismissSheet', () => {
  it('não fecha com arraste curto e lento', () => {
    expect(shouldDismissSheet(80, 20, 600)).toBe(false);
  });

  it('fecha com arraste curto e rápido para baixo', () => {
    expect(shouldDismissSheet(80, 600, 600)).toBe(true);
  });

  it('fecha com arraste longo e lento', () => {
    expect(shouldDismissSheet(310, 0, 600)).toBe(true);
  });

  it('não fecha com arremesso para cima mesmo após offset grande', () => {
    expect(shouldDismissSheet(400, -600, 600)).toBe(false);
  });
});

describe('nearestSnap', () => {
  it('encontra o ponto mais próximo e mantém o primeiro em empate', () => {
    expect(nearestSnap(74, [0, 50, 100])).toBe(50);
    expect(nearestSnap(75, [50, 100])).toBe(50);
  });

  it('devolve a posição quando não há pontos', () => {
    expect(nearestSnap(42, [])).toBe(42);
  });

  it('resolve posições negativas e além do último ponto', () => {
    expect(nearestSnap(-40, [0, 100, 200])).toBe(0);
    expect(nearestSnap(260, [0, 100, 200])).toBe(200);
  });
});

describe('recentVelocity', () => {
  it('calcula a velocidade média das amostras dentro da janela', () => {
    expect(
      recentVelocity(
        [
          { position: 0, time: 900 },
          { position: 10, time: 940 },
          { position: 40, time: 1000 },
        ],
        1000,
      ),
    ).toBe(500);
  });

  it('retorna zero quando a última amostra expirou', () => {
    expect(
      recentVelocity(
        [
          { position: 0, time: 800 },
          { position: 10, time: 900 },
        ],
        1000,
      ),
    ).toBe(0);
  });

  it('retorna zero com menos de duas amostras recentes', () => {
    expect(
      recentVelocity(
        [
          { position: 0, time: 900 },
          { position: 10, time: 990 },
        ],
        1000,
      ),
    ).toBe(0);
  });

  it('calcula velocidade negativa para movimento para trás', () => {
    expect(
      recentVelocity(
        [
          { position: 40, time: 940 },
          { position: 10, time: 1000 },
        ],
        1000,
      ),
    ).toBe(-500);
  });

  it('ignora amostras antigas fora da janela', () => {
    expect(
      recentVelocity(
        [
          { position: -1000, time: 800 },
          { position: 10, time: 940 },
          { position: 40, time: 1000 },
        ],
        1000,
      ),
    ).toBe(500);
  });
});
