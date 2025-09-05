import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, AlertCircle } from 'lucide-react';
import { useReservation } from './ReservationContext';
import emailjs from '@emailjs/browser';

const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    acceptPrivacy: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  const { setReservation } = useReservation();
  const navigate = useNavigate();

  // Configuration EmailJS
  const EMAILJS_SERVICE_ID = 'service_e66bw3r';
  const EMAILJS_TEMPLATE_ID = 'template_bw9ftg3';
  const EMAILJS_PUBLIC_KEY = 'ltxb49mmACD2WglQ7';

  const sendConfirmationEmail = async (userData: any) => {
    try {
      console.log('Tentative d\'envoi d\'email de confirmation...');
      console.log('Service ID:', EMAILJS_SERVICE_ID);
      console.log('Template ID:', EMAILJS_TEMPLATE_ID);
      console.log('Public Key:', EMAILJS_PUBLIC_KEY);
      
      // Template simple qui fonctionne à coup sûr
      const templateParams = {
        to_email: userData.email,
        to_name: `${userData.firstName} ${userData.lastName}`,
        from_name: 'Habi-Home',
        message: `Bonjour ${userData.firstName},\n\nMerci pour votre réservation d'appareil révolutionnaire !\n\nNous vous contacterons sous 24h pour finaliser votre commande.\n\nCordialement,\nL'équipe Habi-Home`,
        order_id: `RES${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
        product_name: 'Habi-Home Pro'
      };

      console.log('Paramètres du template:', templateParams);

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      
      console.log('Email de confirmation envoyé avec succès !', result);
    } catch (error) {
      console.error('Erreur envoi email:', error);
      console.error('Détails de l\'erreur:', error);
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est obligatoire';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est obligatoire';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est obligatoire';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }
    
    if (!formData.acceptPrivacy) {
      newErrors.acceptPrivacy = 'Vous devez accepter la politique de confidentialité';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Envoi vers Formspree
      const response = await fetch('https://formspree.io/f/xqadglge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          message: 'Nouvelle réservation d\'appareil',
          _subject: 'Réservation AppliPro - ' + formData.firstName + ' ' + formData.lastName
        })
      });
      
      if (response.ok) {
        // Envoyer l'email de confirmation au client
        await sendConfirmationEmail(formData);
        
        setReservation(formData);
        navigate('/confirmation');
      } else {
        throw new Error('Erreur lors de l\'envoi');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'envoi de votre réservation. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prénom *
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.firstName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Votre prénom"
          />
          {errors.firstName && (
            <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
              <AlertCircle className="h-4 w-4" />
              <span>{errors.firstName}</span>
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom *
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.lastName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Votre nom"
          />
          {errors.lastName && (
            <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
              <AlertCircle className="h-4 w-4" />
              <span>{errors.lastName}</span>
            </p>
          )}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Adresse email *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition-colors ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="votre@email.com"
        />
        {errors.email && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>
      
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          id="acceptPrivacy"
          name="acceptPrivacy"
          checked={formData.acceptPrivacy}
          onChange={handleChange}
          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="acceptPrivacy" className="text-sm text-gray-700">
          J'accepte que mes données soient utilisées pour traiter ma réservation conformément à la 
          <a href="#" className="text-blue-600 hover:underline"> politique de confidentialité RGPD</a>.
        </label>
      </div>
      {errors.acceptPrivacy && (
        <p className="text-red-600 text-sm flex items-center space-x-1">
          <AlertCircle className="h-4 w-4" />
          <span>{errors.acceptPrivacy}</span>
        </p>
      )}
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-500 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Traitement en cours...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-5 w-5" />
            <span>Réserver maintenant - Gratuit</span>
          </div>
        )}
      </button>
      
      <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
        <Lock className="h-4 w-4" />
        <span>Vos données sont sécurisées et protégées selon les normes RGPD</span>
      </div>
    </form>
  );
};

export default ReservationForm;