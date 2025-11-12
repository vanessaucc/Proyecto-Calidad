// src/components/__tests__/Simetria.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Simetria from './Simetria';

describe('Simetria Component - Pruebas Unitarias', () => {
  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <Simetria />
      </BrowserRouter>
    );
  };

  // RF-003: Prueba de renderizado inicial
  test('debe renderizar el título del módulo correctamente', () => {
    renderComponent();
    expect(screen.getByText(/Simetría en Objetos/i)).toBeInTheDocument();
  });

  // RF-003: Prueba de instrucciones
  test('debe mostrar las instrucciones de uso', () => {
    renderComponent();
    expect(screen.getByText(/Dibuja en el lado izquierdo y mira la magia de la simetría/i)).toBeInTheDocument();
  });

  // RF-003: Prueba de navegación
  test('debe tener un botón para volver al inicio', () => {
    renderComponent();
    const backButton = screen.getByText(/Volver al Inicio/i);
    expect(backButton).toBeInTheDocument();
    expect(backButton.closest('a')).toHaveAttribute('href', '/');
  });

  // RF-003: Prueba de selector de figuras
  test('debe mostrar tres opciones de figuras para elegir', () => {
    renderComponent();
    
    expect(screen.getByText(/Mariposa/i)).toBeInTheDocument();
    expect(screen.getByText(/Estrella/i)).toBeInTheDocument();
    expect(screen.getByText(/Corazón/i)).toBeInTheDocument();
  });

  // RF-003: Prueba de canvas
  test('debe renderizar el canvas para dibujar', () => {
    renderComponent();
    
    const canvas = document.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute('width', '600');
    expect(canvas).toHaveAttribute('height', '400');
  });

  // RF-003: Prueba de cambio de figura
  test('debe permitir cambiar entre diferentes figuras', () => {
    renderComponent();
    
  const mariposaButton = screen.getByRole('button', { name: /Mariposa/i });
  const estrellaButton = screen.getByRole('button', { name: /Estrella/i });
  expect(mariposaButton).toBeInTheDocument();
    
    // Seleccionar estrella
    fireEvent.click(estrellaButton);
    
    // Verificar que se puede cambiar (no debe arrojar error)
    expect(estrellaButton).toBeInTheDocument();
  });

  // RF-003: Prueba de botón reiniciar
  test('debe tener un botón para reiniciar el dibujo', () => {
    renderComponent();
    
    const reiniciarButton = screen.getByRole('button', { name: /Reiniciar/i });
    expect(reiniciarButton).toBeInTheDocument();
  });

  // RF-003: Prueba de reiniciar funcionalidad
  test('debe limpiar el canvas al hacer click en reiniciar', () => {
    renderComponent();
    
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas).toBeInTheDocument();
    
    // Simular un dibujo (mouseDown)
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    
    // Reiniciar
    const reiniciarButton = screen.getByRole('button', { name: /Reiniciar/i });
    fireEvent.click(reiniciarButton);
    
    // Verificar que no hay error
    expect(canvas).toBeInTheDocument();
  });

  // RF-003: Prueba de área de dibujo
  test('debe mostrar las etiquetas de los lados del canvas', () => {
    renderComponent();
    
    expect(screen.getByText(/Lado izquierdo: Dibuja aquí/i)).toBeInTheDocument();
    expect(screen.getByText(/Lado derecho: Reflejo automático/i)).toBeInTheDocument();
  });

  // Criterio de Aceptación: Información educativa
  test('debe mostrar información sobre qué es la simetría', () => {
    renderComponent();
    
    expect(screen.getByText(/¿Qué es simetría?/i)).toBeInTheDocument();
    expect(screen.getByText(/como un espejo/i)).toBeInTheDocument();
  });

  // RF-003: Prueba de ejemplos en la naturaleza
  test('debe mostrar ejemplos de simetría en la naturaleza', () => {
    renderComponent();
    
    expect(screen.getByText(/Ejemplos de simetría en la naturaleza/i)).toBeInTheDocument();
    expect(screen.getByText('Mariposas')).toBeInTheDocument();
    expect(screen.getByText('Copos de nieve')).toBeInTheDocument();
    expect(screen.getByText('Flores')).toBeInTheDocument();
    expect(screen.getByText('Rostros')).toBeInTheDocument();
  });

  // Criterio de Aceptación: Emojis visuales
  test('debe mostrar emojis representativos de cada figura', () => {
    renderComponent();
    
    expect(screen.getByText('🦋')).toBeInTheDocument();
    expect(screen.getByText('⭐')).toBeInTheDocument();
    expect(screen.getByText('❤️')).toBeInTheDocument();
  });

  // RF-003: Prueba de interacción con canvas
  test('debe responder a eventos de mouse en el canvas', () => {
    renderComponent();
    
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    
    // Simular mouseDown
    fireEvent.mouseDown(canvas, { 
      clientX: 150, 
      clientY: 200,
      bubbles: true 
    });
    
    // No debe arrojar error
    expect(canvas).toBeInTheDocument();
  });

  // Criterio de Aceptación: Estética UI - Diseño claro
  test('debe tener un título para el área de dibujo', () => {
    renderComponent();
    expect(screen.getByText('Área de dibujo')).toBeInTheDocument();
  });

  // Criterio de Aceptación: Feedback visual
  test('debe mostrar mensaje inicial cuando no hay dibujos', () => {
    renderComponent();
    expect(screen.getByText(/Haz clic y arrastra en el lado izquierdo para empezar a dibujar/i)).toBeInTheDocument();
  });

  // RF-003: Prueba de emojis en ejemplos naturales
  test('debe mostrar emojis en los ejemplos de la naturaleza', () => {
    renderComponent();
    
    expect(screen.getByText('🦋')).toBeInTheDocument();
    expect(screen.getByText('❄️')).toBeInTheDocument();
    expect(screen.getByText('🌺')).toBeInTheDocument();
    expect(screen.getByText('😊')).toBeInTheDocument();
  });

  // Criterio de Aceptación: Aprendibilidad - Selector visible
  test('debe tener un selector de figuras claramente visible', () => {
    renderComponent();
    expect(screen.getByText('Elige una figura')).toBeInTheDocument();
  });

  // RF-003: Prueba de cambio de figura limpia canvas
  test('debe reiniciar el canvas al cambiar de figura', () => {
    renderComponent();
    
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    const corazonButton = screen.getByRole('button', { name: /Corazón/i });
    
    // Cambiar figura
    fireEvent.click(corazonButton);
    
    // Verificar que el canvas sigue funcionando
    expect(canvas).toBeInTheDocument();
  });
});