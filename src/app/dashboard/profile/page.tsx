
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) {
    redirect("/login");
  }

  let userData;

  try {
    userData = JSON.parse(sessionCookie.value);
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">

        <div className="border-b border-slate-200 pb-5 mb-6">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full mb-3">
            PROFIL TERPROTEKSI
          </span>

          <h1 className="text-2xl font-bold text-slate-800">
            Profil Pengguna
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Informasi akun mahasiswa yang sedang login.
          </p>
        </div>

        <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-5">

          <div>
            <p className="text-sm text-slate-500">Nama Lengkap</p>
            <p className="font-semibold text-slate-800">
              {userData.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">NIM</p>
            <p className="font-semibold text-slate-800">
              {userData.nim || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="font-semibold text-slate-800">
              {userData.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Hak Akses</p>
            <p className="font-semibold text-slate-800">
              {userData.role}
            </p>
          </div>

        </div>

        <div className="mt-6">
          <Link
            href="/dashboard"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg"
          >
            Kembali ke Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}
