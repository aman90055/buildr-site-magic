/** Public entry point shared by homepage calls to action. */
export const PUBLIC_PDF_START_PATH = "/merge";
/** Account registration entry point for the homepage Start Free button. */
export const HOME_REGISTRATION_PATH = "/auth?mode=signup";
/** Start Free: registration for visitors, the public PDF tool for people already signed in. */
export const getStartFreePath = (signedIn: boolean) => (signedIn ? PUBLIC_PDF_START_PATH : HOME_REGISTRATION_PATH);
