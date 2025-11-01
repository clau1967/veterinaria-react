// src/pages/Home.tsx

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 text-center p-6">
      <img
        src="/logo_uno.jpg"
        alt="Logo Veterinaria Santiago Barrera"
        className="w-48 h-48 object-contain mb-6 rounded-2xl shadow-md"
      />
      <h1 className="text-4xl font-bold text-yellow-700 mb-2">
        Veterinaria Santiago Barrera
      </h1>
      <p className="text-lg text-gray-700 mb-4">
        Bienvenido al sistema de gestión veterinaria.
      </p>
      <p className="text-gray-600 mb-6">
        Administra fácilmente tus citas, tutores y reportes.
      </p>
      <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition">
        Entrar al sistema
      </button>
    </div>
  );
}
