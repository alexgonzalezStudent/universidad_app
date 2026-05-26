from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
# Permitir peticiones desde el frontend de React
CORS(app)

# Configuración de la conexión a SQLite
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///universidad.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Definición de la Tabla de Usuarios (Estudiantes)
class Usuario(db.Model):
    __tablename__ = 'usuarios'
    
    id = db.Column(db.Integer, primary_key=True)
    cedula = db.Column(db.String(20), unique=True, nullable=False)
    nombre = db.Column(db.String(50), nullable=False)
    apellido = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)  # En producción, aplica un hash aquí
    carrera = db.Column(db.String(100), nullable=False)

# Crear la base de datos y las tablas automáticamente si no existen
with app.app_context():
    db.create_all()

# Ruta para el registro de usuarios
@app.route('/api/registro', methods=['POST'])
def registrar_usuario():
    data = request.json
    
    # Validaciones rápidas de campos requeridos
    campos_obligatorios = ['cedula', 'nombre', 'apellido', 'email', 'password', 'carrera']
    if not all(campo in data for campo in campos_obligatorios):
        return jsonify({"error": "Faltan datos obligatorios"}), 400

    # Verificar si la cédula o el correo ya están registrados
    usuario_existente = Usuario.query.filter(
        (Usuario.cedula == data['cedula']) | (Usuario.email == data['email'])
    ).first()
    
    if usuario_existente:
        return jsonify({"error": "La cédula o el correo electrónico ya se encuentran registrados"}), 400

    # Instanciar el nuevo usuario
    nuevo_usuario = Usuario(
        cedula=data['cedula'],
        nombre=data['nombre'],
        apellido=data['apellido'],
        email=data['email'],
        password=data['password'],  # Nota de seguridad: usar werkzeug.security para generar hashes en entornos reales
        carrera=data['carrera']
    )

    try:
        db.session.add(nuevo_usuario)
        db.session.commit()
        return jsonify({"message": "Estudiante registrado exitosamente"}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Error interno al guardar en la base de datos"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=8080) # <--- Cambiado a 8080