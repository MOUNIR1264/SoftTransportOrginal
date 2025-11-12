// Script pour remplacer le formulaire de devis par un bouton "Nous contacter"
// Ce script s'exécute après le chargement de la page

document.addEventListener('DOMContentLoaded', function() {
    // Attendre que le DOM soit complètement chargé
    setTimeout(function() {
        // Chercher et supprimer la section du formulaire de devis
        const devisSection = document.querySelector('section[id="devis"]');
        
        if (devisSection) {
            // Créer le nouveau contenu avec le bouton de contact
            const contactHTML = `
                <section id="contact" class="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
                    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="text-center">
                            <h2 class="text-4xl font-bold text-white mb-6">Des questions ?</h2>
                            <p class="text-xl text-blue-100 mb-8">Contactez-nous directement pour obtenir un devis ou des informations sur nos services de déménagement.</p>
                            
                            <a href="mailto:soft.transports@gmail.com?subject=Demande%20d%27informations%20%E2%80%93%20Entreprise%20de%20d%C3%A9m%C3%A9nagement&body=Bonjour,%0A%0AJe%20souhaite%20obtenir%20des%20informations%20concernant%20vos%20services%20de%20d%C3%A9m%C3%A9nagement.%0A%0AVoici%20quelques%20d%C3%A9tails%20:%0A-%20Nom%20et%20pr%C3%A9nom%20:%0A-%20Adresse%20de%20d%C3%A9part%20:%0A-%20Adresse%20d%27arriv%C3%A9e%20:%0A-%20Date%20souhait%C3%A9e%20du%20d%C3%A9m%C3%A9nagement%20:%0A-%20Volume%20approximatif%20%C3%A0%20d%C3%A9m%C3%A9nager%20:%0A-%20Avez-vous%20besoin%20de%20cartons%20ou%20de%20mat%C3%A9riel%20d%27emballage%20%3F%20Oui%20/%20Non%0A-%20Souhaitez-vous%20un%20service%20de%20d%C3%A9montage%20et%20remontage%20de%20meubles%20%3F%20Oui%20/%20Non%0A%0AMerci%20de%20me%20transmettre%20un%20devis%20ou%20de%20me%20recontacter%20pour%20plus%20de%20d%C3%A9tails.%0A%0ACordialement,%0A%5BVotre%20nom%5D%0A%5BVotre%20num%C3%A9ro%20de%20t%C3%A9l%C3%A9phone%5D" 
                               class="inline-block px-8 py-4 bg-white text-blue-600 font-bold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                📧 Nous contacter
                            </a>
                            
                            <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div class="bg-white bg-opacity-10 p-6 rounded-lg">
                                    <div class="text-3xl mb-2">📞</div>
                                    <h3 class="text-white font-bold mb-2">Par téléphone</h3>
                                    <a href="tel:+33758562250" class="text-blue-100 hover:text-white">07 58 56 22 50</a>
                                </div>
                                <div class="bg-white bg-opacity-10 p-6 rounded-lg">
                                    <div class="text-3xl mb-2">📧</div>
                                    <h3 class="text-white font-bold mb-2">Par email</h3>
                                    <a href="mailto:soft.transports@gmail.com" class="text-blue-100 hover:text-white">soft.transports@gmail.com</a>
                                </div>
                                <div class="bg-white bg-opacity-10 p-6 rounded-lg">
                                    <div class="text-3xl mb-2">⏰</div>
                                    <h3 class="text-white font-bold mb-2">Disponibilité</h3>
                                    <p class="text-blue-100">24h/7j</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            `;
            
            // Remplacer la section de devis par la nouvelle section de contact
            devisSection.outerHTML = contactHTML;
            
            console.log('✅ Formulaire de devis remplacé par le bouton "Nous contacter"');
        } else {
            console.log('⚠️ Section de devis non trouvée');
        }
    }, 500); // Délai pour s'assurer que le DOM est complètement chargé
});
