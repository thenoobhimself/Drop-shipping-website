import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQPage: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "Comment fonctionne le processus de réservation ?",
      answer: "La réservation est simple et gratuite. Vous remplissez le formulaire avec vos informations de base, puis notre équipe vous contacte sous 24h pour confirmer votre commande et organiser la livraison. Aucun paiement n'est requis lors de la réservation."
    },
    {
      question: "Combien coûte le produit ?",
      answer: "Le prix final sera communiqué lors de l'appel de confirmation. Nous proposons différentes options de paiement pour s'adapter à votre budget, incluant des facilités de paiement."
    },
    {
      question: "Quels sont les délais de livraison ?",
      answer: "La livraison est gratuite et s'effectue généralement sous 3-5 jours ouvrés partout en France métropolitaine. Nous vous confirmerons le créneau exact lors de notre appel."
    },
    {
      question: "Puis-je annuler ma réservation ?",
      answer: "Absolument ! Vous pouvez annuler votre réservation à tout moment en nous contactant. Aucune pénalité ne s'applique puisque la réservation est gratuite et sans engagement."
    },
    {
      question: "Le produit est-il garanti ?",
      answer: "Oui, tous nos produits bénéficient d'une garantie constructeur de 2 ans. Notre service après-vente basé en France est à votre disposition pour toute question ou problème."
    },
    {
      question: "Comment mes données personnelles sont-elles protégées ?",
      answer: "Nous respectons strictement le RGPD. Vos données sont chiffrées, sécurisées et utilisées uniquement pour traiter votre réservation. Elles ne sont jamais vendues ou partagées avec des tiers."
    },
    {
      question: "Puis-je payer à la livraison ?",
      answer: "Nous proposons plusieurs options de paiement qui seront détaillées lors de notre appel de confirmation, incluant des solutions de paiement flexibles."
    },
    {
      question: "Que se passe-t-il si le produit ne me convient pas ?",
      answer: "Vous disposez de 14 jours de droit de rétractation conformément à la loi française. Le retour est gratuit et nous organisons la reprise si nécessaire."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Questions fréquentes
          </h1>
          <p className="text-lg text-gray-600">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openItems.includes(index) ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              
              {openItems.includes(index) && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
       
        
      </div>
    </div>
  );
};

export default FAQPage;