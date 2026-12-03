-- Datos de ejemplo para la práctica
INSERT INTO estudiantes (documento, nombre, apellido, grado) VALUES
  ('1065100001', 'Valentina', 'Araújo',    0),
  ('1065100002', 'Santiago',  'Bolaño',    1),
  ('1065100003', 'Isabella',  'Castro',    3),
  ('1065100004', 'Matías',    'Daza',      5),
  ('1065100005', 'Mariana',   'Escalona',  5),
  ('1065100006', 'Samuel',    'Fuentes',   7),
  ('1065100007', 'Luciana',   'Gutiérrez', 9),
  ('1065100008', 'Sebastián', 'Hinojosa', 11)
ON CONFLICT (documento) DO NOTHING;
