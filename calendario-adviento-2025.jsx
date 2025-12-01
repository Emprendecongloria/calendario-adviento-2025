import React, { useState, useMemo } from 'react';
import { X, ChevronRight, Lock } from 'lucide-react';

export default function CalendarioAdviento() {
  const [selectedDay, setSelectedDay] = useState(null);
  
  // Obtener la fecha actual
  const today = useMemo(() => {
    const date = new Date();
    const month = date.getMonth() + 1;
    const dayOfMonth = date.getDate();
    
    if (month !== 12) {
      return 10; // Demo: día 10
    }
    
    return dayOfMonth > 25 ? 25 : dayOfMonth;
  }, []);
  
  const isDayUnlocked = (dayNumber) => dayNumber <= today;
  
  const handleDayClick = (dayData) => {
    if (isDayUnlocked(dayData.day)) {
      setSelectedDay(dayData);
    }
  };

  const days = [
    // FASE 1: MENTALIDAD (Días 1-6)
    {
      day: 1,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Tu verdad sobre los seguidores',
      contenido: 'Frase transformacional + Audio 3min: "Lo que necesitas NO es más seguidores, es una conexión clara"',
      tipo: 'Audio + Reflexión',
      emoji: '🧠',
      recursos: [
        { nombre: 'Audio - Frase Transformacional', tipo: 'audio', url: 'https://drive.google.com/file/d/1LWnaxGM9kBp4T5nq9z0K8k7O1hXk0U7W/view?usp=sharing', icono: '🎙️' },
        { nombre: 'Reflexión PDF', tipo: 'pdf', url: 'https://docs.google.com/document/d/1YEFhJNmU_KipKS5QSK5405GQUDgQ66JZ/edit?usp=sharing&ouid=107455164939099506457&rtpof=true&sd=true', icono: '📄' }
      ]
    },
    {
      day: 2,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Descubre tu sabotaje',
      contenido: 'Quiz interactivo: "¿Cuál es tu sabotaje más grande en redes?"',
      tipo: 'Quiz Interactivo',
      emoji: '🎯',
      recursos: [
        { nombre: 'Quiz - Link de Acceso', tipo: 'link', url: 'https://tu-link-aqui.com/quiz-dia-2', icono: '❓' }
      ]
    },
    {
      day: 3,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Limpia tus creencias',
      contenido: 'PDF descargable: "Las 5 creencias limitantes que frenan a profesionales +40 en IA"',
      tipo: 'PDF Descargable',
      emoji: '📄',
      recursos: [
        { nombre: 'Descargar PDF', tipo: 'pdf', url: 'https://tu-link-aqui.com/creencias-limitantes.pdf', icono: '📥' }
      ]
    },
    {
      day: 4,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Vender es dar',
      contenido: 'Video corto (1min): Gloria explicando por qué vender desde tu esencia NO es egoísmo',
      tipo: 'Video',
      emoji: '🎬',
      recursos: [
        { nombre: 'Ver Video', tipo: 'video', url: 'https://youtube.com/tu-video-dia-4', icono: '🎥' }
      ]
    },
    {
      day: 5,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Tu esencia resuena',
      contenido: 'Frase + reflexión: "Tu experiencia no necesita competir, necesita resonar"',
      tipo: 'Reflexión',
      emoji: '✨',
      recursos: [
        { nombre: 'Lectura + Ejercicio', tipo: 'pdf', url: 'https://tu-link-aqui.com/reflexion-esencia.pdf', icono: '📖' }
      ]
    },
    {
      day: 6,
      fase: 'Mentalidad',
      faseColor: '#a61f51',
      titulo: 'Antes de crear',
      contenido: 'Checklist: "Antes de crear contenido, responde esto"',
      tipo: 'Checklist',
      emoji: '✅',
      recursos: [
        { nombre: 'Descargar Checklist', tipo: 'pdf', url: 'https://tu-link-aqui.com/checklist-dia-6.pdf', icono: '✅' }
      ]
    },

    // FASE 2: CLARIDAD (Días 7-13)
    {
      day: 7,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'Tu propuesta única',
      contenido: 'Plantilla: "Tu Proposición de Venta Única en 5 pasos"',
      tipo: 'Plantilla',
      emoji: '💎',
      recursos: [
        { nombre: 'Plantilla Descargable', tipo: 'pdf', url: 'https://tu-link-aqui.com/plantilla-proposicion.pdf', icono: '📝' }
      ]
    },
    {
      day: 8,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'Qué vender (sin complejidad)',
      contenido: 'Video tutorial (5min): "Cómo descubrir qué vender sin complicarte"',
      tipo: 'Video Tutorial',
      emoji: '🎓',
      recursos: [
        { nombre: 'Ver Tutorial', tipo: 'video', url: 'https://youtube.com/tu-video-dia-8', icono: '🎥' },
        { nombre: 'Notas del Video', tipo: 'pdf', url: 'https://tu-link-aqui.com/notas-dia-8.pdf', icono: '📋' }
      ]
    },
    {
      day: 9,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'De miedo a 15K en ventas',
      contenido: 'Caso de estudio: Cliente que pasó de "no sé vender" a 15K en ventas',
      tipo: 'Caso de Estudio',
      emoji: '📈',
      recursos: [
        { nombre: 'Leer Caso de Estudio', tipo: 'pdf', url: 'https://tu-link-aqui.com/caso-estudio-dia-9.pdf', icono: '📚' },
        { nombre: 'Entrevista Video', tipo: 'video', url: 'https://youtube.com/entrevista-cliente', icono: '🎬' }
      ]
    },
    {
      day: 10,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'Cuenta tu historia',
      contenido: 'Guía: "Cómo contar tu historia SIN sonar a vendedor"',
      tipo: 'Guía',
      emoji: '📖',
      recursos: [
        { nombre: 'Descargar Guía', tipo: 'pdf', url: 'https://tu-link-aqui.com/guia-historia-dia-10.pdf', icono: '📖' },
        { nombre: 'Ejemplos + Plantillas', tipo: 'pdf', url: 'https://tu-link-aqui.com/ejemplos-dia-10.pdf', icono: '💡' }
      ]
    },
    {
      day: 11,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'Pitch con IA',
      contenido: 'Prompt listo: "Crea tu Pitch Auténtico" con ChatGPT o Claude',
      tipo: 'Prompt IA',
      emoji: '🤖',
      recursos: [
        { nombre: 'Copiar Prompt', tipo: 'texto', url: 'https://tu-link-aqui.com/prompt-dia-11', icono: '📋' },
        { nombre: 'Guía de Uso', tipo: 'pdf', url: 'https://tu-link-aqui.com/guia-prompt-dia-11.pdf', icono: '📚' }
      ]
    },
    {
      day: 12,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'La estructura es libertad',
      contenido: 'Audio: Gloria hablando de por qué la estructura libera tu potencial',
      tipo: 'Audio',
      emoji: '🎙️',
      recursos: [
        { nombre: 'Escuchar Audio', tipo: 'audio', url: 'https://tu-link-aqui.com/audio-dia-12.mp3', icono: '🎧' },
        { nombre: 'Transcripción', tipo: 'pdf', url: 'https://tu-link-aqui.com/transcripcion-dia-12.pdf', icono: '📄' }
      ]
    },
    {
      day: 13,
      fase: 'Claridad',
      faseColor: '#024361',
      titulo: 'Tu mensaje en 15 min',
      contenido: 'Checklist: "Tu mensaje claro en 15 minutos"',
      tipo: 'Checklist',
      emoji: '⚡',
      recursos: [
        { nombre: 'Checklist Interactivo', tipo: 'link', url: 'https://tu-link-aqui.com/checklist-dia-13', icono: '✅' }
      ]
    },

    // FASE 3: ACCIÓN (Días 14-21)
    {
      day: 14,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: '30 ideas de contenido',
      contenido: 'Lista: "30 Ideas alineadas con tu esencia"',
      tipo: 'Plantilla',
      emoji: '💡',
      recursos: [
        { nombre: 'Descargar Lista de Ideas', tipo: 'pdf', url: 'https://tu-link-aqui.com/30-ideas-dia-14.pdf', icono: '💡' },
        { nombre: 'Hoja de Cálculo Editable', tipo: 'link', url: 'https://docs.google.com/spreadsheets/tu-sheet', icono: '📊' }
      ]
    },
    {
      day: 15,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'Contenido en 20 minutos',
      contenido: 'Tutorial: "Cómo crear contenido en 20min sin sufrir"',
      tipo: 'Video Tutorial',
      emoji: '⏱️',
      recursos: [
        { nombre: 'Ver Tutorial Paso a Paso', tipo: 'video', url: 'https://youtube.com/tutorial-dia-15', icono: '🎥' },
        { nombre: 'Checklist de Proceso', tipo: 'pdf', url: 'https://tu-link-aqui.com/proceso-dia-15.pdf', icono: '📋' }
      ]
    },
    {
      day: 16,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'Sesión en vivo',
      contenido: 'Video demo: Gloria creando contenido desde cero',
      tipo: 'Video En Vivo',
      emoji: '🎥',
      recursos: [
        { nombre: 'Ver Grabación En Vivo', tipo: 'video', url: 'https://youtube.com/sesion-vivo-dia-16', icono: '🎬' },
        { nombre: 'Archivos del Proyecto', tipo: 'link', url: 'https://drive.google.com/tu-carpeta', icono: '📁' }
      ]
    },
    {
      day: 17,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'Post que vende',
      contenido: 'Template: "Post que Vende sin Parecer Venta"',
      tipo: 'Template',
      emoji: '📝',
      recursos: [
        { nombre: 'Descargar Template', tipo: 'pdf', url: 'https://tu-link-aqui.com/template-post-dia-17.pdf', icono: '📝' },
        { nombre: 'Ejemplo Completo', tipo: 'pdf', url: 'https://tu-link-aqui.com/ejemplo-post-dia-17.pdf', icono: '✨' }
      ]
    },
    {
      day: 18,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'Responde sin quemarte',
      contenido: 'Guía: "Cómo responder mensajes sin quemar tiempo"',
      tipo: 'Guía',
      emoji: '💬',
      recursos: [
        { nombre: 'Descargar Guía Completa', tipo: 'pdf', url: 'https://tu-link-aqui.com/guia-respuestas-dia-18.pdf', icono: '📖' },
        { nombre: 'Respuestas Templadas', tipo: 'pdf', url: 'https://tu-link-aqui.com/templates-dia-18.pdf', icono: '💾' }
      ]
    },
    {
      day: 19,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'El poder de responder rápido',
      contenido: 'Video: "Respuestas rápidas + personales = conversión"',
      tipo: 'Video',
      emoji: '⚙️',
      recursos: [
        { nombre: 'Ver Video de Casos', tipo: 'video', url: 'https://youtube.com/respuestas-dia-19', icono: '🎥' },
        { nombre: 'Estrategia en PDF', tipo: 'pdf', url: 'https://tu-link-aqui.com/estrategia-dia-19.pdf', icono: '📋' }
      ]
    },
    {
      day: 20,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: '30 segundos frente a cámara',
      contenido: 'Ejercicio: "Los 30 segundos que no es lo que crees"',
      tipo: 'Ejercicio',
      emoji: '📹',
      recursos: [
        { nombre: 'Tutorial de Técnica', tipo: 'video', url: 'https://youtube.com/tecnica-dia-20', icono: '🎬' },
        { nombre: 'Guía de Grabación', tipo: 'pdf', url: 'https://tu-link-aqui.com/guia-video-dia-20.pdf', icono: '📹' }
      ]
    },
    {
      day: 21,
      fase: 'Acción',
      faseColor: '#db972e',
      titulo: 'Tu primer mes listo',
      contenido: 'Checklist: "Tu primer mes de contenido listo en 2 horas"',
      tipo: 'Checklist',
      emoji: '🎬',
      recursos: [
        { nombre: 'Calendario Completo', tipo: 'pdf', url: 'https://tu-link-aqui.com/calendario-dia-21.pdf', icono: '📅' },
        { nombre: 'Planificador Interactivo', tipo: 'link', url: 'https://docs.google.com/calendar/tu-calendario', icono: '📊' }
      ]
    },

    // FASE 4: CIERRE (Días 22-25)
    {
      day: 22,
      fase: 'Cierre',
      faseColor: '#a61f51',
      titulo: 'Primer cliente en redes',
      contenido: 'Video testimonial: Cliente que vendió su primer servicio',
      tipo: 'Testimonial',
      emoji: '🌟',
      recursos: [
        { nombre: 'Ver Testimonio', tipo: 'video', url: 'https://youtube.com/testimonio-dia-22', icono: '🎥' },
        { nombre: 'Historia Completa (PDF)', tipo: 'pdf', url: 'https://tu-link-aqui.com/historia-dia-22.pdf', icono: '📖' }
      ]
    },
    {
      day: 23,
      fase: 'Cierre',
      faseColor: '#a61f51',
      titulo: '25 días de transformación',
      contenido: 'Reflexión final: "De \'tengo miedo\' a \'vendo sin forzar\'"',
      tipo: 'Reflexión',
      emoji: '🚀',
      recursos: [
        { nombre: 'Lectura Reflexiva', tipo: 'pdf', url: 'https://tu-link-aqui.com/reflexion-final-dia-23.pdf', icono: '📖' },
        { nombre: 'Audio Meditativo', tipo: 'audio', url: 'https://tu-link-aqui.com/meditacion-dia-23.mp3', icono: '🎧' }
      ]
    },
    {
      day: 24,
      fase: 'Cierre',
      faseColor: '#a61f51',
      titulo: 'Comunidad + cierre',
      contenido: 'Acceso a grupo privado exclusivo + llamada con Gloria',
      tipo: 'Acceso VIP',
      emoji: '👥',
      recursos: [
        { nombre: 'Acceder al Grupo Privado', tipo: 'link', url: 'https://community.agenteai360.com', icono: '👥' },
        { nombre: 'Agendar Llamada', tipo: 'link', url: 'https://calendly.com/gloria/llamada-dia-24', icono: '📞' }
      ]
    },
    {
      day: 25,
      fase: 'Cierre',
      faseColor: '#a61f51',
      titulo: '✨ BONUS SORPRESA ✨',
      contenido: 'Masterclass: "Las 3 cosas que DEBES EVITAR en 2025"',
      tipo: 'Masterclass',
      emoji: '🎁',
      recursos: [
        { nombre: 'Acceder a Masterclass', tipo: 'video', url: 'https://zoom.us/tu-masterclass-dia-25', icono: '🎥' },
        { nombre: 'Guía de Recursos 2025', tipo: 'pdf', url: 'https://tu-link-aqui.com/guia-2025.pdf', icono: '📚' },
        { nombre: 'Grupo VIP 30 días', tipo: 'link', url: 'https://community.agenteai360.com/vip-30', icono: '💎' }
      ]
    }
  ];

  const getFaseLabel = (fase) => {
    const labels = {
      'Mentalidad': '1. MENTALIDAD',
      'Claridad': '2. CLARIDAD',
      'Acción': '3. ACCIÓN',
      'Cierre': '4. CIERRE'
    };
    return labels[fase];
  };

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', padding: '40px 20px', fontFamily: 'Poppins, sans-serif' }}>
      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '50px', paddingTop: '20px' }}>
        <p style={{ fontSize: '12px', color: '#a61f51', margin: '0 0 20px 0', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>
          🎁 Una iniciativa de
        </p>
        <h2 style={{ fontSize: '28px', fontFamily: 'Georgia, serif', color: '#024361', margin: '0 0 25px 0', fontWeight: 'bold' }}>
          Gloria Cárdenas
        </h2>
        <p style={{ fontSize: '12px', color: '#666', margin: '0 0 20px 0', fontWeight: '500' }}>
          Estratega de Marca Personal | AgenteIA_360
        </p>
        
        <h1 style={{ fontSize: '48px', fontFamily: 'Georgia, serif', color: '#024361', margin: '0 0 15px 0', fontWeight: 'bold' }}>
          📅 Calendario de Adviento
        </h1>
        <p style={{ fontSize: '18px', color: '#a61f51', margin: '0 0 8px 0', fontWeight: '600' }}>
          25 días hacia tu venta auténtica
        </p>
        <p style={{ fontSize: '14px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
          De sentirte perdido y frustrado… a tener claridad, seguridad y un sistema que vende por ti sin complicarte.
        </p>
        
        <div style={{ marginTop: '20px', padding: '12px 20px', backgroundColor: '#f0f8fb', borderRadius: '8px', borderLeft: '4px solid #a61f51', display: 'inline-block' }}>
          <p style={{ fontSize: '12px', color: '#024361', margin: '0', fontWeight: '500' }}>
            ✨ Creado con claridad, autenticidad y propósito
          </p>
        </div>
      </div>

      {/* GRID DE DÍAS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '15px',
        maxWidth: '1200px',
        margin: '0 auto 60px',
      }}>
        {days.map((dayData) => {
          const isUnlocked = isDayUnlocked(dayData.day);
          const isToday = dayData.day === today;
          
          return (
            <button
              key={dayData.day}
              onClick={() => handleDayClick(dayData)}
              disabled={!isUnlocked}
              style={{
                padding: '20px',
                borderRadius: '12px',
                border: isToday ? `3px solid ${dayData.faseColor}` : 'none',
                backgroundColor: isUnlocked ? dayData.faseColor : '#ccc',
                color: isUnlocked ? '#ffffff' : '#999',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                boxShadow: isToday ? `0 0 20px ${dayData.faseColor}80, 0 4px 15px rgba(0,0,0,0.1)` : '0 4px 15px rgba(0,0,0,0.1)',
                textAlign: 'center',
                opacity: isUnlocked ? 1 : 0.6,
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (isUnlocked) {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = isToday ? `0 0 25px ${dayData.faseColor}, 0 8px 25px rgba(0,0,0,0.2)` : '0 8px 25px rgba(0,0,0,0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (isUnlocked) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = isToday ? `0 0 20px ${dayData.faseColor}80, 0 4px 15px rgba(0,0,0,0.1)` : '0 4px 15px rgba(0,0,0,0.1)';
                }
              }}
            >
              {!isUnlocked && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                }}>
                  <Lock size={32} color="#999" strokeWidth={2} />
                </div>
              )}
              
              <div style={{ fontSize: '28px', marginBottom: '8px', opacity: isUnlocked ? 1 : 0.5 }}>
                {dayData.emoji}
              </div>
              <div style={{ 
                fontSize: '32px', 
                fontFamily: 'Georgia, serif', 
                fontWeight: 'bold', 
                marginBottom: '5px',
                opacity: isUnlocked ? 1 : 0.5
              }}>
                {dayData.day}
              </div>
              <div style={{ 
                fontSize: '11px', 
                opacity: isUnlocked ? 0.9 : 0.5, 
                lineHeight: '1.3' 
              }}>
                {getFaseLabel(dayData.fase)}
              </div>
              
              {isToday && (
                <div style={{
                  marginTop: '8px',
                  fontSize: '10px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  animation: 'pulse 2s infinite',
                }}>
                  ⭐ ¡HOY!
                </div>
              )}
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      {/* MODAL DE DETALLE */}
      {selectedDay && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            maxWidth: '550px',
            width: '100%',
            maxHeight: '85vh',
            padding: '40px',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            overflow: 'auto',
          }}>
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedDay(null)}
              style={{
                position: 'sticky',
                top: 0,
                right: 0,
                float: 'right',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#666',
                fontSize: '24px',
                marginBottom: '20px',
                marginRight: '-20px',
                marginTop: '-20px',
                padding: '10px',
              }}
            >
              <X size={24} />
            </button>

            {/* Contenido modal */}
            <div style={{ textAlign: 'center', marginBottom: '30px', clear: 'both' }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>
                {selectedDay.emoji}
              </div>
              <div style={{
                display: 'inline-block',
                backgroundColor: selectedDay.faseColor,
                color: '#ffffff',
                padding: '6px 16px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                marginBottom: '15px',
              }}>
                {getFaseLabel(selectedDay.fase)}
              </div>
            </div>

            <h2 style={{
              fontFamily: 'Georgia, serif',
              fontSize: '28px',
              color: '#024361',
              margin: '0 0 15px 0',
              fontWeight: 'bold',
            }}>
              Día {selectedDay.day}
            </h2>

            <h3 style={{
              fontSize: '18px',
              color: '#a61f51',
              margin: '0 0 20px 0',
              fontWeight: '600',
            }}>
              {selectedDay.titulo}
            </h3>

            <p style={{
              fontSize: '14px',
              color: '#555',
              lineHeight: '1.8',
              margin: '0 0 20px 0',
            }}>
              {selectedDay.contenido}
            </p>

            <div style={{
              backgroundColor: '#f5f5f5',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#666',
              marginBottom: '20px',
            }}>
              📦 <strong>Formato:</strong> {selectedDay.tipo}
            </div>

            {/* RECURSOS DESCARGABLES */}
            {selectedDay.recursos && selectedDay.recursos.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#024361',
                  margin: '0 0 12px 0',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  📥 Recursos de este día
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedDay.recursos.map((recurso, index) => (
                    <a
                      key={index}
                      href={recurso.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 14px',
                        backgroundColor: '#ffffff',
                        border: `1px solid ${selectedDay.faseColor}`,
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: selectedDay.faseColor,
                        fontSize: '13px',
                        fontWeight: '500',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = selectedDay.faseColor;
                        e.currentTarget.style.color = '#ffffff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.color = selectedDay.faseColor;
                      }}
                    >
                      <span style={{ fontSize: '16px' }}>{recurso.icono}</span>
                      <span style={{ flex: 1 }}>{recurso.nombre}</span>
                      <span style={{ fontSize: '12px' }}>→</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setSelectedDay(null)}
              style={{
                width: '100%',
                padding: '12px 20px',
                backgroundColor: selectedDay.faseColor,
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              Cerrar <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div style={{
        textAlign: 'center',
        borderTop: '2px solid #f0f0f0',
        paddingTop: '40px',
        color: '#666',
      }}>
        <p style={{ fontSize: '14px', margin: '0 0 10px 0' }}>
          <strong>🎯 El Día 25 no es el fin</strong><br />
          Es la puerta a AgenteIA_360 y tu transformación total.
        </p>
        
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '8px',
          borderLeft: '4px solid #a61f51'
        }}>
          <p style={{ fontSize: '12px', color: '#024361', margin: '0 0 8px 0', fontWeight: '600' }}>
            💡 Creado por
          </p>
          <p style={{ fontSize: '14px', color: '#a61f51', margin: '0 0 5px 0', fontWeight: '700' }}>
            Gloria Cárdenas
          </p>
          <p style={{ fontSize: '12px', color: '#666', margin: '0 0 12px 0' }}>
            Estratega de Marca Personal | Creadora de AgenteIA_360
          </p>
          <p style={{ fontSize: '11px', color: '#999', margin: '0', fontStyle: 'italic' }}>
            "La tecnología se adapta a ti, no tú a ella."
          </p>
        </div>
        
        <p style={{ fontSize: '12px', color: '#999', margin: '20px 0 0 0' }}>
          © 2024 AgenteIA_360 | Gloria Cárdenas
        </p>
      </div>

      {/* BOTÓN FLOTANTE WHATSAPP */}
      <a
        href="https://wa.me/393406278995?text=Hola%20Gloria%2C%20tengo%20una%20pregunta%20sobre%20el%20calendario%20de%20adviento"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
          cursor: 'pointer',
          zIndex: 999,
          transition: 'all 0.3s ease',
          textDecoration: 'none',
          fontSize: '28px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 30px rgba(37, 211, 102, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.4)';
        }}
        title="Contactar por WhatsApp"
      >
        💬
      </a>
    </div>
  );
}