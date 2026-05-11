import { LoginForm } from "@/app/admin/login/login-form";

export default function AdminLoginPage() {
  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </section>
  );
}
