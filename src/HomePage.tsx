import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Shield, Truck, Clock, CheckCircle, Users, Play, Award, Zap } from 'lucide-react';
import ReservationForm from './ReservationForm';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product Image Section */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
                  <div className="w-full h-80 rounded-xl overflow-hidden mb-6">
                    <img 
                      src="/src/assets/produit1.jpg" 
                      alt="Habi-Home Pro - Appareil révolutionnaire"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Habi-Home Pro
                  </h2>
                  <p className="text-gray-600 mb-6">
                    L'innovation qui transforme votre quotidien en quelques secondes
                  </p>
                  
                  {/* Product Features */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Économie d'énergie</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Facile à utiliser</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Garantie 2 ans</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Livraison gratuite</span>
                    </div>
                  </div>
                </div>
                
                {/* Trust Badges */}
                <div className="flex justify-center space-x-4 mt-6">
                  <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2 flex items-center space-x-2">
                    <Shield className="h-4 w-4" />
                    <span className="text-sm">Sécurisé</span>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2 flex items-center space-x-2">
                    <Award className="h-4 w-4" />
                    <span className="text-sm">Certifié CE</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Form Section */}
            <div className="order-1 lg:order-2">
              <div className="text-center lg:text-left mb-8">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Réservez votre appareil révolutionnaire
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  Stock limité • Livraison gratuite • Garantie 2 ans
                </p>
                
                <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm mb-8">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span>4.9/5 (2,847 avis)</span>
                  </div>
                  <div className="flex items-center space-x-2 text-blue-100">
                    <Clock className="h-4 w-4" />
                    <span>Plus que 47 unités</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <h3 className="text-gray-900 text-xl font-bold mb-4 text-center">
                  Réservez maintenant - Gratuit
                </h3>
                <ReservationForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Information Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir notre appareil révolutionnaire ?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez les avantages uniques qui font de cet appareil un investissement intelligent pour votre foyer
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Économie d'énergie</h3>
              <p className="text-gray-600">
                Réduisez votre facture d'électricité de 30% grâce à notre technologie innovante
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gain de temps</h3>
              <p className="text-gray-600">
                Automatisez vos tâches quotidiennes et gagnez 2 heures par jour
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sécurité garantie</h3>
              <p className="text-gray-600">
                Conçu selon les normes européennes avec une garantie constructeur de 2 ans
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Voir l'appareil en action
            </h2>
            <p className="text-lg text-gray-600">
              Découvrez comment notre appareil peut transformer votre quotidien
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-video">
                <video 
                  src="/src/assets/videos/userguide.mp4"
                  controls
                  className="w-full h-full object-cover"
                >
                  Votre navigateur ne supporte pas la vidéo
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Guide d'utilisation</h3>
                <p className="text-gray-600">
                  Découvrez comment utiliser votre Habi-Home Pro étape par étape
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-video">
                <video 
                  src="/src/assets/videos/recette.mp4"
                  controls
                  className="w-full h-full object-cover"
                >
                  Votre navigateur ne supporte pas la vidéo
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Recettes et idées</h3>
                <p className="text-gray-600">
                  Découvrez des recettes délicieuses avec votre Habi-Home Pro
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Social Proof Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Déjà 700 clients satisfaits
            </h2>
            <p className="text-lg text-gray-600">Ce qu'ils disent de notre produit</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Incroyable ! Cet appareil a vraiment changé ma routine quotidienne. Je recommande vivement."
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Marie L.</p>
                  <p className="text-sm text-gray-500">Lyon</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Livraison rapide, produit conforme. Excellent rapport qualité-prix !"
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Pierre D.</p>
                  <p className="text-sm text-gray-500">Marseille</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Service client réactif et professionnel. Je suis très satisfaite de mon achat."
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sophie M.</p>
                  <p className="text-sm text-gray-500">Toulouse</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à transformer votre quotidien ?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Rejoignez les 2,847 clients satisfaits • Stock limité • Livraison gratuite
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/reserver"
              className="bg-green-500 text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors inline-block"
            >
              Réserver maintenant - Gratuit
            </Link>
            <div className="flex items-center space-x-2 text-blue-100">
              <Clock className="h-5 w-5" />
              <span className="text-sm">Plus que 47 unités disponibles</span>
            </div>
          </div>
          <p className="text-sm text-blue-200 mt-6">
            ✓ Aucun engagement • ✓ Réservation gratuite • ✓ Données sécurisées RGPD
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;