import { Clock, Shield, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Votre pharmacie en ligne de confiance
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Des milliers de produits de santé et de bien-être, livrés rapidement et en toute sécurité.
            </p>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl">
              Découvrir nos produits
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 p-3 rounded-lg">
                  <Truck className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Livraison rapide</h3>
                  <p className="text-gray-600">Recevez vos commandes en 24-48h</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Paiement sécurisé</h3>
                  <p className="text-gray-600">Transactions 100% sécurisées</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-lg">
                  <Clock className="h-8 w-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Service client 7j/7</h3>
                  <p className="text-gray-600">Une équipe à votre écoute</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
