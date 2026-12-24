import type { Language } from '@/i18n';

/**
 * Conditions d'utilisation et politique de confidentialité affichées dans l'app.
 * PROJET DE TEXTE, à faire valider par un juriste avant le lancement. Il décrit ce que l'app fait réellement :
 * toute nouvelle donnée collectée ou transmise doit être ajoutée ici, en français et en arabe.
 */
export const LEGAL_UPDATED_ON = '24/12/2026';

/** À COMPLÉTER avant le lancement : tant que nom, adresse et e-mail manquent, un bandeau « provisoire » s'affiche. */
export const publisher = {
  name: '', // raison sociale, forme juridique, ICE
  address: '',
  email: '',
  phone: '',
  cndp: '', // numéro de déclaration ou d'autorisation CNDP
};
export const publisherComplete = Boolean(publisher.name && publisher.address && publisher.email);

type Section = { title: string; body: string };

export const legalContent: Record<'terms' | 'privacy', Record<Language, Section[]>> = {
  terms: {
    fr: [
      {
        title: '1. Le service',
        body: "CargoConnect met en relation des expéditeurs qui ont des marchandises à transporter et des transporteurs routiers au Maroc. CargoConnect n'est ni transporteur, ni commissionnaire de transport : le contrat de transport est conclu directement entre l'expéditeur et le transporteur.",
      },
      {
        title: '2. Votre compte',
        body: 'Vous donnez des informations exactes et gardez votre mot de passe secret. Un expéditeur doit fournir son identité (CIN ou ICE) avant sa première annonce. Un transporteur doit fournir ses justificatifs et ceux de ses camions, valides et à jour, et être vérifié avant de proposer un tarif.',
      },
      {
        title: '3. Annonces et marchandises',
        body: "L'expéditeur décrit la marchandise, son poids et sa valeur de façon exacte et déclare qu'elle est conforme à la loi. Les marchandises illicites sont interdites. Les coordonnées ne doivent pas figurer dans les textes publics.",
      },
      {
        title: '4. Prix et paiement',
        body: "Le prix est celui de la proposition acceptée par l'expéditeur. Le paiement se fait directement entre les deux parties : CargoConnect n'encaisse aucune somme et ne garantit pas le paiement.",
      },
      {
        title: '5. Chargement et livraison',
        body: "Le transporteur enregistre des photos et la position du téléphone au chargement et à la livraison, ainsi que le nom et la signature du réceptionnaire. L'expéditeur dispose d'un code de livraison à transmettre au destinataire. Si ce code a été saisi et que l'expéditeur ne répond pas, la livraison est confirmée automatiquement après 48 heures.",
      },
      {
        title: '6. Litiges, signalements et suspension',
        body: "Chaque partie peut signaler un problème depuis l'application. Notre équipe peut consulter les preuves du transport, clôturer un transport bloqué et suspendre un compte en cas de fraude, de fausse déclaration ou de non-respect de ces conditions.",
      },
      {
        title: '7. Responsabilité',
        body: "L'expéditeur et le transporteur sont responsables de leurs engagements respectifs, notamment de l'état de la marchandise, du chargement, de l'assurance et des délais. La vérification des justificatifs par CargoConnect ne garantit pas la bonne exécution d'un transport.",
      },
      {
        title: '8. Fin du compte et droit applicable',
        body: "Vous pouvez supprimer votre compte à tout moment dans « Mon compte », sauf si un transport est en cours. Ces conditions sont soumises au droit marocain. En cas de modification importante, vous serez informé dans l'application.",
      },
    ],
    ar: [
      {
        title: '1. الخدمة',
        body: 'تربط CargoConnect بين مرسلين لديهم بضائع للنقل وناقلين عبر الطرق في المغرب. CargoConnect ليست ناقلًا ولا وكيلًا بالعمولة للنقل: يُبرم عقد النقل مباشرة بين المرسل والناقل.',
      },
      {
        title: '2. حسابك',
        body: 'تلتزم بتقديم معلومات صحيحة وبالحفاظ على سرية كلمة المرور. على المرسل تقديم هويته (البطاقة الوطنية أو ICE) قبل أول إعلان. وعلى الناقل تقديم وثائقه ووثائق شاحناته سارية المفعول، وأن يتم التحقق منه قبل اقتراح أي سعر.',
      },
      {
        title: '3. الإعلانات والبضائع',
        body: 'يصف المرسل البضاعة ووزنها وقيمتها بدقة ويصرّح بأنها مطابقة للقانون. البضائع غير المشروعة ممنوعة. ولا يجوز وضع بيانات الاتصال في النصوص العلنية.',
      },
      {
        title: '4. السعر والدفع',
        body: 'السعر هو سعر العرض الذي قبله المرسل. يتم الدفع مباشرة بين الطرفين: لا تستلم CargoConnect أي مبلغ ولا تضمن الدفع.',
      },
      {
        title: '5. الشحن والتسليم',
        body: 'يسجل الناقل صورًا وموقع الهاتف عند الشحن وعند التسليم، وكذلك اسم المستلم وتوقيعه. يتوفر المرسل على رمز تسليم يرسله إلى المستلم. إذا تم إدخال هذا الرمز ولم يرد المرسل، يتم تأكيد التسليم تلقائيًا بعد 48 ساعة.',
      },
      {
        title: '6. النزاعات والبلاغات والتعليق',
        body: 'يمكن لكل طرف الإبلاغ عن مشكلة من التطبيق. يمكن لفريقنا الاطلاع على إثباتات النقل، وإغلاق عملية نقل متوقفة، وتعليق حساب في حالة الاحتيال أو التصريح الكاذب أو عدم احترام هذه الشروط.',
      },
      {
        title: '7. المسؤولية',
        body: 'المرسل والناقل مسؤولان كل عن التزاماته، خصوصًا حالة البضاعة والشحن والتأمين والآجال. تحقق CargoConnect من الوثائق لا يضمن حسن تنفيذ النقل.',
      },
      {
        title: '8. إنهاء الحساب والقانون المطبق',
        body: 'يمكنك حذف حسابك في أي وقت من «حسابي»، إلا إذا كانت هناك عملية نقل جارية. تخضع هذه الشروط للقانون المغربي. سيتم إعلامك في التطبيق عند أي تعديل مهم.',
      },
    ],
  },
  privacy: {
    fr: [
      {
        title: '1. Données que nous collectons',
        body: "Compte : nom, téléphone, e-mail et photo (facultatifs), mot de passe (enregistré sous forme chiffrée irréversible).\nExpéditeur : CIN ou ICE et pièces correspondantes.\nTransporteur : CIN, permis, selfie, camions, cartes grises et assurances.\nTransports : annonces, adresses, valeur déclarée, destinataire, propositions, photos, nom et signature du réceptionnaire, avis et signalements.\nTechnique : adresse IP et identifiant de notification du téléphone.",
      },
      {
        title: '2. Position GPS et empreinte',
        body: "La position du téléphone du transporteur est enregistrée uniquement au moment où il déclare le chargement et la livraison. Il n'y a pas de suivi en continu. L'empreinte digitale et Face ID restent dans votre téléphone : nous ne les recevons jamais.",
      },
      {
        title: '3. Pourquoi nous les utilisons',
        body: 'Pour créer votre compte, vérifier les identités, mettre en relation les parties, prouver le chargement et la livraison, traiter les litiges, prévenir la fraude et vous envoyer codes et notifications. Nous ne vendons pas vos données.',
      },
      {
        title: '4. Qui les voit',
        body: "Les téléphones et adresses exactes ne sont partagés qu'entre l'expéditeur et le transporteur retenu, après confirmation. Les pièces d'identité et justificatifs ne sont ouverts que par notre équipe autorisée, et chaque consultation est enregistrée.",
      },
      {
        title: '5. Prestataires',
        body: "Nous faisons appel à un hébergeur pour les données et les fichiers, à WhatsApp (Meta) pour envoyer les codes, et à Expo, Google et Apple pour les notifications. Certains peuvent traiter des données hors du Maroc.",
      },
      {
        title: '6. Conservation et suppression',
        body: "Vos données sont conservées tant que votre compte existe. Vous pouvez le supprimer dans « Mon compte » : nom, téléphone, e-mail, photo, pièces d'identité, justificatifs et notifications sont alors effacés. Les transports terminés et leurs preuves restent, sans votre nom de compte, car ils font aussi partie de l'historique de l'autre partie.",
      },
      {
        title: '7. Vos droits',
        body: "Selon la loi 09-08, vous pouvez demander l'accès à vos données, leur rectification, et vous opposer à leur traitement pour un motif légitime. Vous pouvez aussi saisir la CNDP (Commission nationale de contrôle de la protection des données à caractère personnel).",
      },
    ],
    ar: [
      {
        title: '1. البيانات التي نجمعها',
        body: 'الحساب: الاسم والهاتف والبريد الإلكتروني والصورة (اختياريان) وكلمة المرور (محفوظة بشكل مشفر لا رجعة فيه).\nالمرسل: البطاقة الوطنية أو ICE والوثائق المتعلقة بها.\nالناقل: البطاقة الوطنية ورخصة السياقة وصورة الوجه والشاحنات والبطاقات الرمادية والتأمينات.\nعمليات النقل: الإعلانات والعناوين والقيمة المصرح بها والمستلم والعروض والصور واسم المستلم وتوقيعه والتقييمات والبلاغات.\nتقنيًا: عنوان IP ومعرّف إشعارات الهاتف.',
      },
      {
        title: '2. موقع GPS والبصمة',
        body: 'يُسجَّل موقع هاتف الناقل فقط لحظة تصريحه بالشحن وبالتسليم. لا يوجد تتبع مستمر. تبقى البصمة وFace ID داخل هاتفك: لا نتوصل بها أبدًا.',
      },
      {
        title: '3. لماذا نستعملها',
        body: 'لإنشاء حسابك، والتحقق من الهويات، والربط بين الطرفين، وإثبات الشحن والتسليم، ومعالجة النزاعات، والوقاية من الاحتيال، وإرسال الرموز والإشعارات إليك. نحن لا نبيع بياناتك.',
      },
      {
        title: '4. من يطلع عليها',
        body: 'لا تتم مشاركة أرقام الهاتف والعناوين الدقيقة إلا بين المرسل والناقل المختار، بعد التأكيد. ولا يفتح وثائق الهوية والوثائق المهنية إلا فريقنا المخوّل، ويتم تسجيل كل اطلاع.',
      },
      {
        title: '5. مقدمو الخدمات',
        body: 'نستعين بمستضيف للبيانات والملفات، وبواتساب (Meta) لإرسال الرموز، وبـ Expo وGoogle وApple للإشعارات. قد يعالج بعضهم البيانات خارج المغرب.',
      },
      {
        title: '6. الاحتفاظ والحذف',
        body: 'نحتفظ ببياناتك ما دام حسابك موجودًا. يمكنك حذفه من «حسابي»: عندها يُمحى الاسم والهاتف والبريد الإلكتروني والصورة ووثائق الهوية والوثائق المهنية والإشعارات. تبقى عمليات النقل المنتهية وإثباتاتها دون اسم حسابك، لأنها جزء من سجل الطرف الآخر أيضًا.',
      },
      {
        title: '7. حقوقك',
        body: 'وفقًا للقانون 09-08، يمكنك طلب الاطلاع على بياناتك وتصحيحها، والاعتراض على معالجتها لسبب مشروع. كما يمكنك اللجوء إلى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP).',
      },
    ],
  },
};
