import { ActivateAccountPageContent, LoginPageContent } from '../models/auth.model';

export const LOGIN_PAGE_CONTENT: LoginPageContent = {
  brandName: 'OpenDayCare',
  heroTitleLineOne: 'El día de cada niño,',
  heroTitleLineTwo: 'compartido con su familia.',
  heroDescription:
    'Publicá momentos, gestioná las salas y mantené a las familias cerca, desde un solo lugar.',
  nurseryFooterLabel: '🌿 Guardería Sala Soles',
  heading: 'Iniciar sesión',
  subtitle: 'Ingresá para ver el día de hoy.',
  defaultEmail: 'caro@opendaycare.com',
  passwordPlaceholder: '••••••••',
  forgotPasswordLabel: '¿Olvidaste tu contraseña?',
  submitLabel: 'Iniciar sesión',
  invitePromptText: '¿Te invitó la guardería?',
  activateAccountLabel: 'Activá tu cuenta',
};

export const ACTIVATE_ACCOUNT_PAGE_CONTENT: ActivateAccountPageContent = {
  heading: 'Bienvenida a OpenDayCare',
  subtitle: 'Te invitaron a seguir el día de tu hijo. Creá tu contraseña para activar la cuenta.',
  invitedChild: {
    initial: 'M',
    caption: 'Te invitaron a seguir a',
    childAndRoomLabel: 'Mateo · Sala Soles',
  },
  defaultInvitationCode: '7K4P9',
  defaultEmail: 'lucia.fernandez@gmail.com',
  defaultPassword: 'contraseña',
  photoConsentText:
    'Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de la app.',
  submitLabel: 'Activar mi cuenta',
  existingAccountPromptText: '¿Ya tenés cuenta?',
  loginLinkLabel: 'Iniciar sesión',
};
