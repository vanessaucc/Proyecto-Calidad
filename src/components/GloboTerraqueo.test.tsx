/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import GloboTerraqueo from './GloboTerraqueo';

// Mock para Three.js (evita errores por WebGLRenderer)
jest.mock('three', () => ({
  Scene: jest.fn().mockImplementation(() => ({ add: jest.fn() })),
  PerspectiveCamera: jest.fn().mockImplementation(() => ({ position: { z: 0 } })),
  WebGLRenderer: jest.fn().mockImplementation(() => ({
    setSize: jest.fn(),
    domElement: document.createElement('canvas'),
    render: jest.fn(),
    dispose: jest.fn(),
  })),
  SphereGeometry: jest.fn(),
  ShaderMaterial: jest.fn(),
  Mesh: jest.fn().mockImplementation(() => ({})),
  AmbientLight: jest.fn(),
  DirectionalLight: jest.fn().mockImplementation(() => ({ position: { set: jest.fn() } })),
  BackSide: 'BackSide',
  AdditiveBlending: 'AdditiveBlending',
}));

describe('🌍 GloboTerraqueo Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('renderiza el título principal correctamente', () => {
    render(<GloboTerraqueo />);
    expect(screen.getByText('🌍 Aventura por el Mundo 🌍')).toBeInTheDocument();
  });

  it('muestra los continentes disponibles', () => {
    render(<GloboTerraqueo />);
    expect(screen.getByText('América del Norte')).toBeInTheDocument();
    expect(screen.getByText('América del Sur')).toBeInTheDocument();
    expect(screen.getByText('Europa')).toBeInTheDocument();
    expect(screen.getByText('África')).toBeInTheDocument();
    expect(screen.getByText('Asia')).toBeInTheDocument();
    expect(screen.getByText('Oceanía')).toBeInTheDocument();
  });

  it('permite abrir un continente y mostrar sus países', async () => {
    render(<GloboTerraqueo />);
    fireEvent.click(screen.getByText('América del Sur'));

    await waitFor(() => {
      expect(screen.getByText(/Bienvenido a América del Sur/i)).toBeInTheDocument();
    });

    // Países de América del Sur visibles
    expect(screen.getByText('Colombia')).toBeInTheDocument();
    expect(screen.getByText('Brasil')).toBeInTheDocument();
  });

  it('muestra los datos del país al seleccionarlo', async () => {
    render(<GloboTerraqueo />);
    fireEvent.click(screen.getByText('América del Sur'));

    await waitFor(() => {
      fireEvent.click(screen.getByText('Colombia'));
    });

    await waitFor(() => {
      expect(screen.getByText('Colombia tiene más de 1,900 especies de aves.')).toBeInTheDocument();
      expect(screen.getByText('Capital: Bogotá')).toBeInTheDocument();
      expect(screen.getByText(/🎯 Responder Pregunta/i)).toBeInTheDocument();
    });
  });

  it('permite responder una pregunta correctamente y sumar puntos', async () => {
    render(<GloboTerraqueo />);
    fireEvent.click(screen.getByText('América del Sur'));

    await waitFor(() => {
      fireEvent.click(screen.getByText('Colombia'));
    });

    await waitFor(() => {
      fireEvent.click(screen.getByText(/Responder Pregunta/i));
    });

    await waitFor(() => {
      expect(screen.getByText(/Pregunta sobre Colombia/i)).toBeInTheDocument();
    });

    // Clic en la respuesta correcta (Especies de aves)
    const correctAnswer = screen.getByText('Especies de aves');
    fireEvent.click(correctAnswer);

    await waitFor(() => {
      expect(screen.getByText(/🎉 CORRECTO/i)).toBeInTheDocument();
    });
  });

  it('permite volver al inicio desde la vista del país', async () => {
    render(<GloboTerraqueo />);
    fireEvent.click(screen.getByText('América del Sur'));

    await waitFor(() => {
      fireEvent.click(screen.getByText('Colombia'));
    });

    await waitFor(() => {
      fireEvent.click(screen.getByText(/← Volver al Inicio/i));
    });

    await waitFor(() => {
      expect(screen.getByText('🌍 Aventura por el Mundo 🌍')).toBeInTheDocument();
    });
  });
});
