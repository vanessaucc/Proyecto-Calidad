// src/components/__tests__/SistemaSolar.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SistemaSolar from './SistemaSolar';

describe('SistemaSolar Component - Pruebas Unitarias', () => {
  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <SistemaSolar />
      </BrowserRouter>
    );
  };

  // RF-001: Prueba de renderizado inicial
  test('debe renderizar el título del módulo correctamente', () => {
    renderComponent();
    expect(screen.getByText(/Sistema Solar Interactivo/i)).toBeInTheDocument();
  });

  // RF-001: Prueba de instrucciones
  test('debe mostrar las instrucciones de uso', () => {
    renderComponent();
    expect(screen.getByText(/Haz clic en un planeta para conocer más sobre él/i)).toBeInTheDocument();
  });

  // RF-001: Prueba de navegación
  test('debe tener un botón para volver al inicio', () => {
    renderComponent();
    const backButton = screen.getByText(/Volver al Inicio/i);
    expect(backButton).toBeInTheDocument();
    expect(backButton.closest('a')).toHaveAttribute('href', '/');
  });

  // RF-001: Prueba de planetas - Existencia
  test('debe renderizar todos los 8 planetas del sistema solar', () => {
    renderComponent();
    
    const planets = [
      'Mercurio', 'Venus', 'Tierra', 'Marte',
      'Júpiter', 'Saturno', 'Urano', 'Neptuno'
    ];

    planets.forEach(planet => {
      const planetButtons = screen.getAllByRole('button', { name: new RegExp(planet, 'i') });
      expect(planetButtons.length).toBeGreaterThan(0);
    });
  });

  // RF-001: Prueba de interactividad - Click en planeta
  test('debe abrir modal con información al hacer click en un planeta', () => {
    renderComponent();
    
    const mercurioButton = screen.getByRole('button', { name: /Ver información de Mercurio/i });
    fireEvent.click(mercurioButton);

    // Verificar que aparece el modal con información
    expect(screen.getByText('Mercurio')).toBeInTheDocument();
    expect(screen.getByText(/57.9 millones km/i)).toBeInTheDocument();
    expect(screen.getByText(/88 días/i)).toBeInTheDocument();
  });

  // RF-001: Prueba de cierre de modal
  test('debe cerrar el modal al hacer click en el botón cerrar', () => {
    renderComponent();
    
    // Abrir modal
    const planetButton = screen.getByRole('button', { name: /Ver información de Venus/i });
    fireEvent.click(planetButton);
    
    // Verificar que está abierto
    expect(screen.getByText(/108.2 millones km/i)).toBeInTheDocument();
    
    // Cerrar modal
    const closeButton = screen.getByRole('button', { name: /Cerrar/i });
    fireEvent.click(closeButton);
    
    // Verificar que no está visible (usando queryBy que devuelve null)
    expect(screen.queryByText(/108.2 millones km/i)).not.toBeInTheDocument();
  });

  // RF-001: Prueba de información completa del planeta
  test('debe mostrar toda la información del planeta seleccionado', () => {
    renderComponent();
    
    const tierraButton = screen.getByRole('button', { name: /Ver información de Tierra/i });
    fireEvent.click(tierraButton);

    // Verificar todos los campos de información
    expect(screen.getByText('Tierra')).toBeInTheDocument();
    expect(screen.getByText(/149.6 millones km/i)).toBeInTheDocument();
    expect(screen.getByText(/365 días/i)).toBeInTheDocument();
    expect(screen.getByText(/15°C/i)).toBeInTheDocument();
    expect(screen.getByText(/El único planeta conocido con vida/i)).toBeInTheDocument();
  });

  // Criterio de Aceptación: Estética UI - Elementos visuales
  test('debe tener elementos visuales para el Sol', () => {
    renderComponent();
    expect(screen.getByText('☀️')).toBeInTheDocument();
  });

  // Criterio de Aceptación: Aprendibilidad - Accesibilidad
  test('los botones de planetas deben tener etiquetas aria correctas', () => {
    renderComponent();
    
    const mercurioButton = screen.getByRole('button', { name: /Ver información de Mercurio/i });
    expect(mercurioButton).toHaveAttribute('aria-label', 'Ver información de Mercurio');
  });

  // Criterio de Aceptación: Información debe mostrarse inmediatamente
  test('la información del planeta debe mostrarse sin delay', () => {
    renderComponent();
    
    const marteButton = screen.getByRole('button', { name: /Ver información de Marte/i });
    fireEvent.click(marteButton);

    // Verificar respuesta inmediata
    const marteTitle = screen.getByText('Marte');
    expect(marteTitle).toBeInTheDocument();
  });

  // RF-001: Prueba de múltiples interacciones
  test('debe permitir ver información de múltiples planetas consecutivamente', () => {
    renderComponent();
    
    // Ver Júpiter
    const jupiterButton = screen.getByRole('button', { name: /Ver información de Júpiter/i });
    fireEvent.click(jupiterButton);
    expect(screen.getByText(/778.5 millones km/i)).toBeInTheDocument();
    
    // Cerrar
    fireEvent.click(screen.getByRole('button', { name: /Cerrar/i }));
    
    // Ver Saturno
    const saturnoButton = screen.getByRole('button', { name: /Ver información de Saturno/i });
    fireEvent.click(saturnoButton);
    expect(screen.getByText(/1.434 mil millones km/i)).toBeInTheDocument();
  });
});