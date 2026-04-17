import React, { useState } from 'react';
import './BookingForm.css';

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const HOURS = Array.from({ length: 16 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);
const ACTIVITIES = [
  "vodka y charla viendo las estrellas", "tranqui, haceme masajitos (y si, si soy el mejor)" , "Cena romántica con velas satanicas", "picnic y planetario (lo que siempre me cancelas)", 
  "Cenita afuera", "Noche de pelis y geoguessr (haces vos el pororo)", "Visita por museums", "Escape room con agostina", "Ya fue nos vamos de vacas a colon"
];
const ITEMS = [
  "nada si CON VOS ME SOBRA (dudo que la elijas, forra) !!!!","vodka (ves que sos una borracha)", "papitas", "mates", "sanguchito", 
  "ajedrez", "Nada (viajamos liviano)"
];

const BookingForm = () => {
  const [formData, setFormData] = useState({
    day: '',
    timeFrom: '',
    timeTo: '',
    activity: '',
    items: [],
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const toggleItem = (item) => {
    setFormData(prev => {
      // If "Nada (viajamos liviano)" is selected, clear everything else
      if (item === "Nada (viajamos liviano)") {
        return { ...prev, items: prev.items.includes(item) ? [] : [item] };
      }
      
      let newItems = [...prev.items];
      // remove "Nada" if we select something else
      newItems = newItems.filter(i => i !== "Nada (viajamos liviano)");
      
      if (newItems.includes(item)) {
        newItems = newItems.filter(i => i !== item);
      } else {
        newItems.push(item);
      }
      return { ...prev, items: newItems };
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.day) newErrors.day = "Por favor, selecciona un día.";
    if (!formData.timeFrom) newErrors.timeFrom = "Selecciona una hora de inicio.";
    if (!formData.timeTo) newErrors.timeTo = "Selecciona de finalización.";
    if (!formData.activity) newErrors.activity = "Elige qué haremos.";
    if (formData.items.length === 0) newErrors.items = "Selecciona al menos una opción.";

    // validate timeFrom < timeTo logic could be added here, simplified for now
    if (formData.timeFrom && formData.timeTo) {
      const from = parseInt(formData.timeFrom.split(':')[0]);
      const to = parseInt(formData.timeTo.split(':')[0]);
      if (from >= to) {
        newErrors.timeTo = "La hora de fin debe ser posterior a la de inicio.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const text = `🗓 *Nueva solicitud de cita*\n\n📅 *Día:* ${formData.day}\n🕐 *Horario:* ${formData.timeFrom} – ${formData.timeTo}\n🎯 *Actividad:* ${formData.activity}\n🎒 *Llevar:* ${formData.items.join(', ')}\n📝 *Notas:* ${formData.notes || "Sin notas adicionales"}\n\n_Creado por https://hfitsolutions.vercel.app/ ✨_`;
      const encodedText = encodeURIComponent(text);
      const url = `https://wa.me/543416524078?text=${encodedText}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge">Veamosnos porfa</span>
        <h1 className="title">Agenda tu momento conmigo</h1>
        <p className="subtitle">Probando cositas se me ocurrio hacerte este sitio para que no tengas que sumarte mas carga mental, ya tenes demasiado con el trabajo y tus estudios. Cuando necesites desestresarte y salir un rato de tu burbuja, completame las elecciones y te ayudo con eso</p>
      </div>

      <form onSubmit={handleSubmit} className="booking-form">
        
        <div className="form-group">
          <label>Día preferido</label>
          <select 
            name="day" 
            value={formData.day} 
            onChange={handleChange}
            className={errors.day ? 'error-input' : ''}
          >
            <option value="">Selecciona un día</option>
            {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.day && <span className="error-text">{errors.day}</span>}
        </div>

        <div className="form-row">
          <div className="form-group half">
            <label>Desde</label>
            <select 
              name="timeFrom" 
              value={formData.timeFrom} 
              onChange={handleChange}
              className={errors.timeFrom ? 'error-input' : ''}
            >
              <option value="">00:00</option>
              {HOURS.map(h => <option key={`from-${h}`} value={h}>{h}</option>)}
            </select>
            {errors.timeFrom && <span className="error-text">{errors.timeFrom}</span>}
          </div>
          <div className="form-group half">
            <label>Hasta</label>
            <select 
              name="timeTo" 
              value={formData.timeTo} 
              onChange={handleChange}
              className={errors.timeTo ? 'error-input' : ''}
            >
               <option value="">me quedo en el hotel</option>
              {HOURS.map(h => <option key={`to-${h}`} value={h}>{h}</option>)}
            </select>
            {errors.timeTo && <span className="error-text">{errors.timeTo}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Actividad</label>
          <select 
            name="activity" 
            value={formData.activity} 
            onChange={handleChange}
            className={errors.activity ? 'error-input' : ''}
          >
            <option value="">¿Qué plan te gustaría?</option>
            {ACTIVITIES.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          {errors.activity && <span className="error-text">{errors.activity}</span>}
        </div>

        <div className="form-group">
          <label>Objetos a llevar</label>
          <div className="chips-grid">
            {ITEMS.map(item => (
              <button 
                type="button" 
                key={item}
                className={`chip ${formData.items.includes(item) ? 'selected' : ''} ${errors.items ? 'error-chip' : ''}`}
                onClick={() => {
                  toggleItem(item);
                  if (errors.items) setErrors(prev => ({ ...prev, items: null }));
                }}
              >
                {item}
              </button>
            ))}
          </div>
          {errors.items && <span className="error-text">{errors.items}</span>}
        </div>

        <div className="form-group">
          <label>Notas adicionales</label>
          <textarea 
            name="notes"
            placeholder="¿Algo más a tener en cuenta?"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <button type="submit" className="submit-btn">
          <svg className="wa-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
          Confirmar solicitud de cita
        </button>

      </form>
      
      <div className="card-footer">
        <p>Las solicitudes están sujetas a disponibilidad. La aceptación no está garantizada. Exceso de demanda ultimamente.</p>
      </div>
    </div>
  );
};

export default BookingForm;
