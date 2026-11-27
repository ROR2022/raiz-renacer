import { CheckInAdmin } from "@/components/admin"
import { requireCeremoniasAdmin } from "@/lib/auth/guards"
export default async function CheckInPage(){await requireCeremoniasAdmin();return <CheckInAdmin/>}
