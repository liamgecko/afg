"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import FloatingInput from "@/components/ui/floating-input";
import FloatingSelect from "@/components/ui/floating-select";
import { DesktopNav } from "@/components/ui/desktop-nav";
import { ResponsiveMenu } from "@/components/ui/responsive-menu";

function normalizeTel(tel: string) {
  return tel.replace(/[^\d+]/g, "");
}

export function ContactHero() {
  const [enquiryType, setEnquiryType] = useState("");
  const [lessonType, setLessonType] = useState("");
  const [handicap, setHandicap] = useState("");

  const menuItems = [
    { href: "/about-me", label: "About me" },
    { href: "/lessons", label: "Lessons" },
    { href: "/golf-tips", label: "Golf tips" },
    { href: "/contact", label: "Contact" },
  ] as const;

  const telephoneNumber = "07590458517";
  const emailAddress = "info@alifultongolf.com";

  const telHref = `tel:${normalizeTel(telephoneNumber)}`;
  const isLessonEnquiry = enquiryType === "book-a-lesson";

  return (
    <header className="mx-auto max-w-[1440px] text-brand-dark dark:text-brand-light">
      <div className="grid grid-cols-1 gap-8 px-6 py-6 pb-16 lg:h-full lg:grid-cols-2 lg:px-10 lg:py-8 lg:pb-24">
        {/* Left */}
        <div className="order-1 flex flex-col gap-24">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Home" className="no-underline inline-flex">
              <Image
                src="/alifulton-logo-dark.svg"
                alt="Ali Fulton logo"
                width={56}
                height={56}
                className="h-10 w-auto dark:hidden"
                priority
              />
              <Image
                src="/alifulton-logo-light.svg"
                alt="Ali Fulton logo"
                width={56}
                height={56}
                className="hidden h-10 w-auto dark:inline"
                priority
              />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden flex-1 justify-end md:flex xl:justify-center"
            >
              <DesktopNav items={[...menuItems]} />
            </nav>

            <ResponsiveMenu items={[...menuItems]} />
          </div>

          <div className="max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
              Contact
            </div>
            <h1 className="mt-4">Get in touch.</h1>
            <p className="mt-4 max-w-prose">
              I’d love to hear from you. Use the booking form or reach out using
              the contact details below.
            </p>

            <div className="mt-10 space-y-3">
              <p className="text-brand-dark dark:text-brand-light">
                <a href={telHref} className="font-semibold">
                  {telephoneNumber}
                </a>
              </p>
              <p className="text-brand-dark dark:text-brand-light">
                <a href={`mailto:${emailAddress}`} className="font-semibold">
                  {emailAddress}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="order-2">
          <div className="rounded-2xl bg-white p-8 dark:bg-brand-dark-accent lg:p-10">
            <div className="mb-8">
              <h3>Ready to get started?</h3>
              <p className="mt-3">
                Share a few details and I’ll come back to you with the next
                steps. If you’re booking a lesson, choose your lesson type and
                handicap so I can tailor the session.
              </p>
            </div>
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <FloatingInput
                  type="text"
                  id="firstName"
                  name="firstName"
                  label="First name"
                  required
                />
                <FloatingInput
                  type="text"
                  id="lastName"
                  name="lastName"
                  label="Last name"
                  required
                />
              </div>

              <FloatingInput
                type="email"
                id="email"
                name="email"
                label="Email address"
                required
              />

              <FloatingInput
                type="tel"
                id="telephone"
                name="telephone"
                label="Telephone number"
                required
              />

              <FloatingSelect
                id="enquiryType"
                name="enquiryType"
                label="Enquiry type"
                required
                value={enquiryType}
                onChange={(e) => {
                  const next = e.target.value;
                  setEnquiryType(next);
                  if (next !== "book-a-lesson") {
                    setLessonType("");
                    setHandicap("");
                  }
                }}
                options={[
                  { value: "book-a-lesson", label: "Book a lesson" },
                  { value: "general-enquiry", label: "General enquiry" },
                ]}
              />

              {isLessonEnquiry ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  <FloatingSelect
                    id="lessonType"
                    name="lessonType"
                    label="Lesson type"
                    required
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value)}
                    options={[
                      { value: "1-1-lesson", label: "1:1 lesson" },
                      { value: "1-1-block-package", label: "1:1 block package" },
                      { value: "on-course-lesson", label: "On course lesson" },
                    ]}
                  />

                  <FloatingSelect
                    id="handicap"
                    name="handicap"
                    label="Handicap"
                    required
                    value={handicap}
                    onChange={(e) => setHandicap(e.target.value)}
                    options={[
                      { value: "no-handicap", label: "No handicap" },
                      { value: "scratch-or-better", label: "Scratch or better" },
                      { value: "1-5", label: "1-5" },
                      { value: "5-10", label: "5-10" },
                      { value: "10-18", label: "10-18" },
                      { value: "18-plus", label: "18+" },
                    ]}
                  />
                </div>
              ) : null}

              <FloatingInput
                id="message"
                name="message"
                label="Message"
                isTextarea
                rows={5}
              />

              <button
                type="submit"
                className="w-full rounded-md bg-brand-lime px-6 py-4 text-sm font-bold uppercase tracking-wide text-brand-dark transition-colors hover:bg-brand-lime/90 active:bg-brand-lime/85"
              >
                Book now
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
}

