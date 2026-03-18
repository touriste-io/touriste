require('dotenv').config();
const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const session = require('express-session');
const cors = require('cors');

// Connexion DB (sera utilisée par les modèles)
require('./config/db');

// Import des routeurs
const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const guideRoutes = require('./routes/guide');
const adminRoutes = require('./routes/admin');
const touristeRoutes = require('./routes/touriste');
const planRoutes = require('./routes/plan');
const reservationRoutes = require('./routes/reservation');
const avisRoutes = require('./routes/avis');
const abonnementRoutes = require('./routes/abonnement');
const messageRoutes = require('./routes/message');
const notificationRoutes = require('./routes/notification');
const delegationRoutes = require('./routes/delegation');
const gouvernoratRoutes = require('./routes/gouvernorat');
const planLieuRoutes = require('./routes/planLieu');
const paiementRoutes = require('./routes/paiement');
const homeRoutes = require('./routes/home');

const app = express();

// Helpers Handlebars
const helpers = require('./utils/helpers');

// Configuration du moteur de vue
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, '../frontend/views/layouts'),
  partialsDir: path.join(__dirname, '../frontend/views/partials'),
  helpers: helpers
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, '../frontend/views'));

// Middlewares standards
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));
app.use(cors());

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'ton_secret_super_secret',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// Middleware pour injecter l'utilisateur dans les vues
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.isDevelopment = process.env.NODE_ENV !== 'production';
  next();
});

// Routes
app.use('/', indexRoutes);
app.use('/auth', authRoutes);
app.use('/', homeRoutes);
app.use('/guide', guideRoutes);
app.use('/admin', adminRoutes);
app.use('/touriste', touristeRoutes);
app.use('/plans', planRoutes);
app.use('/reservations', reservationRoutes);
app.use('/avis', avisRoutes);
app.use('/abonnement', abonnementRoutes);
app.use('/messages', messageRoutes);
app.use('/notifications', notificationRoutes);
app.use('/delegations', delegationRoutes);
app.use('/gouvernorats', gouvernoratRoutes);
app.use('/plan-lieux', planLieuRoutes);
app.use('/paiements', paiementRoutes);

// Gestion 404
app.use((req, res) => {
  res.status(404).render('404', { url: req.originalUrl });
});

// Gestion des erreurs 500
app.use((err, req, res, next) => {
  console.error('ERREUR:', err);
  res.status(500).render('500', { error: err.message });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});