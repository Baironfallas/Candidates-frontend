const es = {
  documentTitle: "Lotus | Portal de candidatos",
  switchLanguage: "Cambiar idioma",
  logoAlt: "Logo de Lotus",
  unknownError: "Ocurrió un error desconocido",

  loginTitle: "Somos el equipo Lotus",
  loginSubtitle: "Inicia sesión en tu cuenta",
  loginButton: "INICIAR SESIÓN",
  loggingIn: "Ingresando...",
  loginError: "No se pudo iniciar sesión",
  noAccount: "¿No tienes cuenta?",
  loginPanelTitle: "Somos más que una empresa",
  loginPanelText:
    "Únete a una plataforma donde tus habilidades se encuentran con oportunidades reales. En Lotus te conectamos con empresas que buscan tu talento. Empieza hoy.",

  emailPlaceholder: "Correo",
  passwordPlaceholder: "Contraseña",
  namePlaceholder: "Nombre",
  surnamePlaceholder: "Apellido",

  registerTitle: "Registro",
  registerSubtitle: "Crea una cuenta nueva",
  registerButton: "REGISTRARSE",
  registering: "Registrando...",
  registerSuccess: "Registro exitoso, ya puedes iniciar sesión",
  registerError: "Ocurrió un error durante el registro",
  haveAccount: "¿Ya tienes cuenta?",
  loginLink: "Inicia sesión",
  registerPanelTitle: "Bienvenido a Lotus",
  registerPanelText:
    "Únete a nuestra comunidad y descubre todo lo que tenemos para ofrecerte. Tu camino empieza aquí.",
  nameRequired: "El nombre es obligatorio",
  surnameRequired: "El apellido es obligatorio",
  invalidEmail: "Correo no válido",
  passwordMin: "Mínimo 8 caracteres",

  navProfile: "Mi perfil",
  navJobs: "Ver ofertas",
  navApplications: "Mis postulaciones",
  logout: "Cerrar sesión",

  avatarAlt: "Foto de perfil",
  profileTitle: "Bienvenido a tu perfil",
  nameLabel: "Nombre",
  surnameLabel: "Apellido",
  emailLabel: "Correo",
  profileError: "No se pudo obtener la información del usuario.",

  skillsTitle: "Habilidades",
  skillsLoading: "Cargando habilidades...",
  skillsError: "Error al cargar habilidades",
  skillUpdateError: "No se pudo actualizar la habilidad.",

  jobsLoading: "Cargando ofertas...",
  jobsError: "Error al cargar ofertas",
  jobsEmpty: "No hay ofertas que coincidan con tus habilidades. Agrega más en tu perfil.",
  positionLabel: "Puesto",
  descriptionLabel: "Descripción",
  skillsLabel: "Habilidades",
  apply: "Aplicar",
  applying: "Aplicando...",
  applySuccess: "¡Te has postulado con éxito!",
  applyError: "Ocurrió un error al postularte.",

  companyColumn: "Empresa",
  withdraw: "Retirar",
  withdrawSuccess: "Postulación retirada.",
  withdrawError: "No se pudo retirar la postulación.",
  applicationsLoading: "Cargando postulaciones...",
  applicationsError: "Error al cargar postulaciones",
  applicationsEmpty: "Todavía no te has postulado a ninguna oferta.",
};

export type Translations = typeof es;

const en: Translations = {
  documentTitle: "Lotus | Candidate portal",
  switchLanguage: "Change language",
  logoAlt: "Lotus logo",
  unknownError: "An unknown error occurred",

  loginTitle: "We are The Lotus Team",
  loginSubtitle: "Please log in to your account",
  loginButton: "LOG IN",
  loggingIn: "Logging in...",
  loginError: "Invalid email or password",
  noAccount: "Don't have an account?",
  loginPanelTitle: "We are more than just a company",
  loginPanelText:
    "Join a platform where your skills meet real opportunities. At Lotus, we help you connect with companies looking for your unique talent. Start your journey today.",

  emailPlaceholder: "Email",
  passwordPlaceholder: "Password",
  namePlaceholder: "Name",
  surnamePlaceholder: "Surname",

  registerTitle: "Register",
  registerSubtitle: "Create a new account with us",
  registerButton: "REGISTER",
  registering: "Registering...",
  registerSuccess: "Registration successful, you can now log in",
  registerError: "An error occurred during registration",
  haveAccount: "Already have an account?",
  loginLink: "Log in",
  registerPanelTitle: "Welcome to Lotus",
  registerPanelText:
    "Join our community and explore the best features we have to offer. Your journey starts here.",
  nameRequired: "Name is required",
  surnameRequired: "Surname is required",
  invalidEmail: "Invalid email",
  passwordMin: "At least 8 characters",

  navProfile: "My profile",
  navJobs: "Job offers",
  navApplications: "My applications",
  logout: "Log out",

  avatarAlt: "Profile picture",
  profileTitle: "Welcome to your profile",
  nameLabel: "Name",
  surnameLabel: "Surname",
  emailLabel: "Email",
  profileError: "Could not load user information.",

  skillsTitle: "Skills",
  skillsLoading: "Loading skills...",
  skillsError: "Error loading skills",
  skillUpdateError: "Could not update the skill.",

  jobsLoading: "Loading job offers...",
  jobsError: "Error loading job offers",
  jobsEmpty: "No job offers match your skills. Add more on your profile.",
  positionLabel: "Position",
  descriptionLabel: "Description",
  skillsLabel: "Skills",
  apply: "Apply",
  applying: "Applying...",
  applySuccess: "You have applied successfully!",
  applyError: "An error occurred while applying.",

  companyColumn: "Company",
  withdraw: "Withdraw",
  withdrawSuccess: "Application withdrawn.",
  withdrawError: "Could not withdraw the application.",
  applicationsLoading: "Loading applications...",
  applicationsError: "Error loading applications",
  applicationsEmpty: "You haven't applied to any job offer yet.",
};

export const translations = { es, en };

export type Language = keyof typeof translations;
