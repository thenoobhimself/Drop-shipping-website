import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Mail, Clock } from 'lucide-react';
import { useReservation } from './ReservationContext';

const ConfirmationPage: React.FC = () => {
  const { reservation } = useReservation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!reservation) {
      navigate('/');
    }
  }, [reservation, navigate]);

  if (!reservation) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Réservation confirmée !
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Merci <strong>{reservation.firstName}</strong>, votre réservation a été enregistrée avec succès.
          </p>
          
          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
            <h3 className="font-semibold text-gray-900 mb-4">Récapitulatif de votre réservation :</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Nom :</span> {reservation.firstName} {reservation.lastName}</p>
              <p><span className="font-medium">Email :</span> {reservation.email}</p>
              <p><span className="font-medium">Date :</span> {new Date().toLocaleDateString('fr-FR')}</p>
              <p><span className="font-medium">Numéro de réservation :</span> #RES{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 text-blue-600 mb-2" />
              <p className="font-semibold text-gray-900">Email de confirmation</p>
              <p className="text-sm text-gray-600 text-center">
                Vous recevrez un email avec tous les détails dans les prochaines minutes
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <Clock className="h-8 w-8 text-orange-600 mb-2" />
              <p className="font-semibold text-gray-900">Prochaines étapes</p>
              <p className="text-sm text-gray-600 text-center">
                Notre équipe vous contactera sous 24h pour finaliser votre commande
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 text-green-600 mb-2" />
              <p className="font-semibold text-gray-900">Besoin d'aide ?</p>
              <p className="text-sm text-gray-600 text-center">
                Contactez-nous par email
              </p>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 text-sm">
              <strong>Important :</strong> Votre réservation est valable 48h. Notre équipe vous contactera rapidement pour confirmer votre commande et organiser la livraison.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Retour à l'accueil
            </Link>
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;