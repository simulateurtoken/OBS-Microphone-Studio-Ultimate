# Installateur OMS du pilote — candidat

Ce projet est un installateur Windows 11 x64 pour le matériel ROOT\OMSVirtualAudio.
Le build production exige le paquet approuvé INF/SYS/CAT et un manifeste de hashes
indépendamment approuvé; le script de vérification vérifie les signatures du catalogue.
Il embarque exactement les trois fichiers après contrôle des empreintes. L'exécution
refuse un lanceur non signé, exige une autorisation administrateur et un consentement,
puis utilise SetupAPI et NewDev sans forcer une sélection de pilote. Windows conserve
ses contrôles de signature. Il ne modifie aucun périphérique par défaut et ne tente
pas de supprimer un périphérique préexistant en cas d'échec.
L'installation et le rollback d'un vrai périphérique n'ont pas été testés. Un
périphérique existant de version identique ou supérieure peut entraîner un retour
d'erreur non bloquant pour le système; le programme n'affirme pas l'installation.
La désinstallation complète, notamment la suppression du package du Driver Store,
fait partie des validations restant à réaliser.
Une compilation sans payload est exclusivement destinée aux tests de CI.
Elle ne peut pas installer de périphérique. Le fichier produit avec payload
dûment approuvé doit encore être signé via l'éditeur et intégré au bundle signé.
