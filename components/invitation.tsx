"use client"

import type { InvitationProps } from "./invitation/invitation-types"
import { BackgroundMusicPlayer } from "./invitation/background-music-player"
import { BusinessCta } from "./invitation/business-cta"
import { EventDetails } from "./invitation/event-details"
import { ExperienceSection } from "./invitation/experience-section"
import { InvitationFooter } from "./invitation/invitation-footer"
import { InvitationHeader } from "./invitation/invitation-header"
import { InvitationHero } from "./invitation/invitation-hero"
import { InvitationIntro } from "./invitation/invitation-intro"
import { MenuSection } from "./invitation/menu-section"
import { PeopleSection } from "./invitation/people-section"
import { RsvpSection } from "./invitation/rsvp-section"
import { WelcomeSection } from "./invitation/welcome-section"
import { WhatsappFloat } from "./invitation/whatsapp-float"
import { useInvitationState } from "./invitation/use-invitation-state"

export default function Invitation({ guest: initialGuest = null, event = null }: InvitationProps) {
  const guest = initialGuest
  const state = useInvitationState({ event, guest })

  return (
    <main className="invitation-shell">
      <BackgroundMusicPlayer started={state.opened} musicUrl={event?.settings?.music_url} />
      {!state.opened && (
        <InvitationIntro guest={guest} opening={state.opening} onOpen={state.openInvitation} />
      )}
      {state.opened && (
        <div className="public-content">
          <InvitationHeader />
          <InvitationHero eventName={state.eventName} eventSubtitle={state.eventSubtitle} eventLocation={state.eventLocation} />
          <WelcomeSection guest={guest} />
          <EventDetails
            eventLocation={state.eventLocation}
            eventDate={state.eventDate}
            eventPrice={state.eventPrice}
            guest={guest}
            locationRevealed={state.locationRevealed}
            canRevealLocation={guest?.status === "confirmed" || (state.rsvpState === "success" && state.rsvpConfirmed)}
            onRevealLocation={() => state.setLocationRevealed(true)}
          />
          <ExperienceSection />
          <PeopleSection />
          <MenuSection dishOpen={state.dishOpen} onToggle={index => state.setDishOpen(index < 0 ? null : index)} />
          <RsvpSection
            event={event}
            guest={guest}
            rsvpState={state.rsvpState}
            rsvpConfirmed={state.rsvpConfirmed}
            reservationLink={state.reservationLink}
            whatsappPhone={state.whatsappPhone}
            onSubmit={state.handleRsvp}
          />
          <BusinessCta />
          <InvitationFooter
            whatsappDisplay={state.whatsappDisplay}
            contactEmail={state.contactEmail}
            instagramUrl={state.instagramUrl}
          />
          <WhatsappFloat phone={state.whatsappPhone} />
        </div>
      )}
    </main>
  )
}
