import React from 'react';
import { Shield, Lock, CheckCircle } from 'lucide-react';
import ReservationForm from './ReservationForm';

const ReservationPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white text-center">
            <h1 className="text-3xl font-bold mb-4">Réservez votre appareil</h1>
            <p className="text-blue-100 text-lg">
              Seulement quelques informations nécessaires pour sécuriser votre réservation
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Informations de réservation
                </h2>
                <ReservationForm />
              </div>
            </div>
            
            <div className="bg-gray-50 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Votre réservation inclut :</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Habi-Home Pro</p>
                    <p className="text-gray-600 text-sm">Avec tous les accessoires inclus</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Livraison gratuite</p>
                    <p className="text-gray-600 text-sm">Partout en France métropolitaine</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Garantie 2 ans</p>
                    <p className="text-gray-600 text-sm">Service après-vente français</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Guide d'utilisation</p>
                    <p className="text-gray-600 text-sm">Manuel en français + vidéos tutoriels</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center space-x-2 text-green-600 mb-2">
                  <Shield className="h-5 w-5" />
                  <span className="font-semibold">Sécurité garantie</span>
                </div>
                <p className="text-sm text-gray-600">
                  Vos données sont protégées selon les normes RGPD. Réservation sans engagement avec paiement sécurisé.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Lock className="h-4 w-4" />
              <span>Données chiffrées SSL</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Conforme RGPD</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Paiement sécurisé</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationPage;