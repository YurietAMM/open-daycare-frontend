export interface LoginPageContent {
  brandName: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroDescription: string;
  nurseryFooterLabel: string;
  heading: string;
  subtitle: string;
  defaultEmail: string;
  passwordPlaceholder: string;
  forgotPasswordLabel: string;
  submitLabel: string;
  invitePromptText: string;
  activateAccountLabel: string;
}

export interface InvitedChildSummary {
  initial: string;
  caption: string;
  childAndRoomLabel: string;
}

export interface ActivateAccountPageContent {
  heading: string;
  subtitle: string;
  invitedChild: InvitedChildSummary;
  defaultInvitationCode: string;
  defaultEmail: string;
  defaultPassword: string;
  photoConsentText: string;
  submitLabel: string;
  existingAccountPromptText: string;
  loginLinkLabel: string;
}
