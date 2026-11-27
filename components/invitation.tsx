"use client";

import type { InvitationProps } from "./invitation/invitation-types";
import { BackgroundMusicPlayer } from "./invitation/background-music-player";
import { BusinessCta } from "./invitation/business-cta";
import { EventDetails } from "./invitation/event-details";
import { ExperienceSection } from "./invitation/experience-section";
import { GallerySection } from "./invitation/gallery-section";
import { InvitationFooter } from "./invitation/invitation-footer";
import { InvitationHeader } from "./invitation/invitation-header";
import { InvitationHero } from "./invitation/invitation-hero";
import { InvitationIntro } from "./invitation/invitation-intro";
import { ItinerarySection } from "./invitation/itinerary-section";
import { MediaSection } from "./invitation/media-section";
import { MenuSection } from "./invitation/menu-section";
import { PeopleSection } from "./invitation/people-section";
import { RsvpSection } from "./invitation/rsvp-section";
import { WelcomeSection } from "./invitation/welcome-section";
import { WhatsappFloat } from "./invitation/whatsapp-float";
import { useInvitationState } from "./invitation/use-invitation-state";
import { buildInvitationContent } from "@/lib/events/invitation-content";
import {
  isRaizRenacerEvent,
  raizRenacerAssets,
} from "@/lib/events/raiz-renacer-assets";

export default function Invitation({
  guest: initialGuest = null,
  event = null,
}: InvitationProps) {
  const guest = initialGuest;
  const state = useInvitationState({ event, guest });
  const content = buildInvitationContent(event);
  const raizRenacer = event
    ? isRaizRenacerEvent(event.event.name, event.event.slug)
    : true;
  const heroImage =
    event?.settings?.hero_image_url ||
    (raizRenacer ? raizRenacerAssets.hero : "/raiz-hero.png");
  const videoUrl = raizRenacer ? raizRenacerAssets.video : null;

  return (
    <main className="invitation-shell">
      <BackgroundMusicPlayer
        started={state.opened}
        musicUrl={event?.settings?.music_url}
      />
      {!state.opened && (
        <InvitationIntro
          guest={guest}
          opening={state.opening}
          onOpen={state.openInvitation}
        />
      )}
      {state.opened && (
        <div className="public-content">
          <InvitationHeader />
          <InvitationHero
            eventName={state.eventName}
            eventSubtitle={state.eventSubtitle}
            eventLocation={state.eventLocation}
            eventDate={state.eventDate}
            imageUrl={heroImage}
          />
          <WelcomeSection guest={guest} content={content.sections.welcome} />
          {videoUrl && <MediaSection videoUrl={videoUrl} />}
          <EventDetails
            eventLocation={state.eventLocation}
            eventDate={state.eventDate}
            eventPrice={state.eventPrice}
            content={content.sections.details}
          />
          <ExperienceSection
            content={content.sections.experience}
            imageUrl={raizRenacer ? raizRenacerAssets.concepts : undefined}
          />
          {raizRenacer && (
            <ItinerarySection
              content={content.sections.itinerary}
              imageUrl={raizRenacerAssets.itinerary}
            />
          )}
          {content.people.length > 0 && (
            <PeopleSection
              people={content.people.map((person, index) => ({
                ...person,
                imageUrl:
                  index === 0
                    ? raizRenacerAssets.people.alejandra
                    : raizRenacerAssets.people.chef,
              }))}
            />
          )}
          {raizRenacer && (
            <GallerySection
              images={[
                {
                  src: raizRenacerAssets.space[0],
                  alt: "Terraza con vista a las montañas de Tepoztlán",
                  caption: "Un espacio para contemplar y compartir.",
                },
                {
                  src: raizRenacerAssets.space[1],
                  alt: "Sala exterior con vista panorámica",
                  caption: "La naturaleza como parte de la experiencia.",
                },
              ]}
            />
          )}
          <MenuSection
            menuImage={raizRenacer ? raizRenacerAssets.menuDetails : undefined}
            items={content.menu}
            dishOpen={state.dishOpen}
            onToggle={(index) => state.setDishOpen(index < 0 ? null : index)}
          />
          <RsvpSection
            event={event}
            guest={guest}
            rsvpState={state.rsvpState}
            rsvpError={state.rsvpError}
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
  );
}
