import { redirect } from "next/navigation"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function requireCeremoniasAdmin() {
  const supabase = await createSupabaseServerClient()
  const { data: userResult } = await supabase.auth.getUser()

  if (!userResult.user) redirect("/admin/login")

  const applicationId = await getCeremoniasApplicationId(supabase)
  const [membershipResult, organizationAdminResult, projectAdminResult] = await Promise.all([
    supabase
      .from("profile_applications")
      .select("role, applications!inner(key)")
      .eq("profile_id", userResult.user.id)
      .eq("application_id", applicationId ?? "")
      .eq("status", "active")
      .maybeSingle<{ role: string }>(),
    supabase
      .from("organization_members")
      .select("role")
      .eq("user_id", userResult.user.id)
      .eq("role", "admin")
      .limit(1)
      .returns<{ role: string }[]>(),
    supabase
      .from("project_members")
      .select("role")
      .eq("user_id", userResult.user.id)
      .eq("role", "admin")
      .limit(1)
      .returns<{ role: string }[]>(),
  ])

  if (membershipResult.error) throw new Error(`No se pudieron verificar los permisos de ceremonias: ${membershipResult.error.message}`)
  if (organizationAdminResult.error) throw new Error(`No se pudieron verificar los permisos de organización: ${organizationAdminResult.error.message}`)
  if (projectAdminResult.error) throw new Error(`No se pudieron verificar los permisos de proyecto: ${projectAdminResult.error.message}`)

  const globalRoleAllowed = (organizationAdminResult.data?.length ?? 0) > 0 || (projectAdminResult.data?.length ?? 0) > 0
  const applicationRoleAllowed = membershipResult.data && ["staff", "manager", "owner"].includes(membershipResult.data.role)

  if (!globalRoleAllowed && !applicationRoleAllowed) redirect("/admin/login")
  return userResult.user
}

async function getCeremoniasApplicationId(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>) {
  const { data, error } = await supabase.from("applications").select("id").eq("key", "ceremonias").maybeSingle<{ id: string }>()
  if (error) throw new Error(`No se pudo cargar la aplicación de ceremonias: ${error.message}`)
  return data?.id
}
