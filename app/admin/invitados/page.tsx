import { GuestsAdmin } from "@/components/admin"
import { requireCeremoniasAdmin } from "@/lib/auth/guards"
export default async function GuestsPage(){await requireCeremoniasAdmin();return <GuestsAdmin/>}
