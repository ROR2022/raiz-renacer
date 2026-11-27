import { GuestsAdmin } from "@/components/admin"
import { requireCeremoniasAdmin } from "@/lib/auth/guards"
export default async function GuestDetailPage({params}:{params:Promise<{id:string}>}){await requireCeremoniasAdmin();const {id}=await params;return <GuestsAdmin guestId={id}/>}
