import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/hooks/use-toast-notification";
import { TooltipProvider } from "@/components/ui/tooltip";
import ChunkErrorBoundary from "@/components/optimization/ChunkErrorBoundary";
import LoadingSkeleton from "@/components/optimization/LoadingSkeleton";
import { createRetryableLazy } from "@/lib/optimization";
import { AccessibilityProvider, SkipLinks, LiveRegion } from "@/components/accessibility";

// Loading component for suspense fallback
const LoadingScreen = () => (
  <div className="h-screen flex items-center justify-center bg-gray-900">
    <div className="max-w-md w-full px-4">
      <LoadingSkeleton variant="card" className="mb-4" />
      <div className="text-center text-gray-400 text-sm">Loading application...</div>
    </div>
  </div>
);

// Retryable lazy loading for critical pages
const HomePage = createRetryableLazy(() => import("@/pages/home"), "HomePage");
const LandingPage = createRetryableLazy(() => import("@/pages/landing"), "LandingPage");
const LoginPage = createRetryableLazy(() => import("@/pages/login"), "LoginPage");
const SignUpPage = createRetryableLazy(() => import("@/pages/signup"), "SignUpPage");
const ForgotPasswordPage = createRetryableLazy(() => import("@/pages/forgot-password"), "ForgotPasswordPage");

// Admin pages with retryable loading
const AdminDashboard = createRetryableLazy(() => import("@/pages/admin/dashboard-new"), "AdminDashboard");
const TeamManagementPage = createRetryableLazy(() => import("@/pages/admin/team"), "TeamManagementPage");
const MemberProfilePage = createRetryableLazy(() => import("@/pages/admin/member-profile"), "MemberProfilePage");
const PayrollPage = createRetryableLazy(() => import("@/pages/admin/payroll"), "PayrollPage");
const InvoicesPage = createRetryableLazy(() => import("@/pages/admin/invoices"), "InvoicesPage");
const AnalyticsPage = createRetryableLazy(() => import("@/pages/admin/analytics"), "AnalyticsPage");
const TreasuryPage = createRetryableLazy(() => import("@/pages/admin/treasury-new"), "TreasuryPage");
const TournamentsPage = createRetryableLazy(() => import("@/pages/admin/tournaments"), "TournamentsPage");
const MessagesPage = createRetryableLazy(() => import("@/pages/admin/messages"), "MessagesPage");
const SponsorshipsPage = createRetryableLazy(() => import("@/pages/admin/sponsorships"), "SponsorshipsPage");
const MySponsorPage = createRetryableLazy(() => import("@/pages/admin/my-sponsors"), "MySponsorPage");
const SponsorshipCreatePage = createRetryableLazy(() => import("@/pages/admin/sponsorship-create"), "SponsorshipCreatePage");
const SponsorshipViewPage = createRetryableLazy(() => import("@/pages/admin/sponsorship-view"), "SponsorshipViewPage");
const SponsorshipDetailsPage = createRetryableLazy(() => import("@/pages/admin/sponsorship-details"), "SponsorshipDetailsPage");
const AttendancePage = createRetryableLazy(() => import("@/pages/admin/attendance"), "AttendancePage");
const ReportsPage = createRetryableLazy(() => import("@/pages/admin/reports"), "ReportsPage");
const SettingsPage = createRetryableLazy(() => import("@/pages/admin/settings"), "SettingsPage");
const AdminPayouts = createRetryableLazy(() => import("@/pages/admin/payouts"), "AdminPayouts");
const AdminAwards = createRetryableLazy(() => import("@/pages/admin/awards"), "AdminAwards");

// Member pages with retryable loading
const MemberDashboard = createRetryableLazy(() => import("@/pages/member/dashboard-new"), "MemberDashboard");
const MemberPayouts = createRetryableLazy(() => import("@/pages/member/payouts"), "MemberPayouts");
const MemberAttendance = createRetryableLazy(() => import("@/pages/member/attendance"), "MemberAttendance");
const MemberProfile = createRetryableLazy(() => import("@/pages/member/profile"), "MemberProfile");
const MemberAnalytics = createRetryableLazy(() => import("@/pages/member/analytics"), "MemberAnalytics");
const MemberInvoices = createRetryableLazy(() => import("@/pages/member/invoices"), "MemberInvoices");
const MemberPayments = createRetryableLazy(() => import("@/pages/member/payments"), "MemberPayments");
const MemberActivity = createRetryableLazy(() => import("@/pages/member/activity"), "MemberActivity");
const MemberSettings = createRetryableLazy(() => import("@/pages/member/settings"), "MemberSettings");
const MemberAwards = createRetryableLazy(() => import("@/pages/member/awards"), "MemberAwards");

// Contract pages with retryable loading
const AdminContracts = createRetryableLazy(() => import("@/pages/admin/contracts"), "AdminContracts");
const AdminMyContractsPage = createRetryableLazy(() => import("@/pages/admin/my-contracts"), "AdminMyContractsPage");
const ContractCreate = createRetryableLazy(() => import("@/pages/admin/contract-create-new"), "ContractCreate");
const ContractRenew = createRetryableLazy(() => import("@/pages/admin/contract-renew"), "ContractRenew");
const ContractDetailsPage = createRetryableLazy(() => import("@/pages/admin/contract-details"), "ContractDetailsPage");
const MemberContracts = createRetryableLazy(() => import("@/pages/member/contracts"), "MemberContracts");
const ContractView = createRetryableLazy(() => import("@/pages/contract-view"), "ContractView");

// Goals pages with retryable loading
const AdminGoals = createRetryableLazy(() => import("@/pages/admin/goals"), "AdminGoals");
const AdminGoalsOverview = createRetryableLazy(() => import("@/pages/admin/goals-overview"), "AdminGoalsOverview");
const AdminMyGoals = createRetryableLazy(() => import("@/pages/admin/my-goals"), "AdminMyGoals");
const AdminGoalCreate = createRetryableLazy(() => import("@/pages/admin/goal-create"), "AdminGoalCreate");
const AdminGoalView = createRetryableLazy(() => import("@/pages/admin/goal-view"), "AdminGoalView");
const AdminGoalVerificationQueue = createRetryableLazy(() => import("@/pages/admin/goal-verification-queue"), "AdminGoalVerificationQueue");
const MemberGoals = createRetryableLazy(() => import("@/pages/member/goals"), "MemberGoals");
const MemberGoalsDashboard = createRetryableLazy(() => import("@/pages/member/goals-dashboard"), "MemberGoalsDashboard");
const MemberGoalView = createRetryableLazy(() => import("@/pages/member/goal-view"), "MemberGoalView");
const MemberOffersContracts = createRetryableLazy(() => import("@/pages/member/offers-contracts"), "MemberOffersContracts");
const MemberActivityLog = createRetryableLazy(() => import("@/pages/member/activity-log"), "MemberActivityLog");
const MemberNotificationsPage = createRetryableLazy(() => import("@/pages/member/notifications"), "MemberNotificationsPage");
const MemberRequestsPage = createRetryableLazy(() => import("@/pages/member/requests"), "MemberRequestsPage");
const MemberPayoutRequests = createRetryableLazy(() => import("@/pages/member/payout-requests"), "MemberPayoutRequests");
const MemberSponsorships = createRetryableLazy(() => import("@/pages/member/sponsorships"), "MemberSponsorships");

// Admin additional pages with retryable loading
const AdminNotificationsPage = createRetryableLazy(() => import("@/pages/admin/notifications"), "AdminNotificationsPage");
const AdminInvitesPage = createRetryableLazy(() => import("@/pages/admin/invites"), "AdminInvitesPage");
const AdminPayrollNew = createRetryableLazy(() => import("@/pages/admin/payroll-new"), "AdminPayrollNew");

// Payment pages with retryable loading
const Checkout = createRetryableLazy(() => import("@/pages/checkout"), "Checkout");
const Subscribe = lazy(() => import("@/pages/subscribe"));
const PaymentSuccess = lazy(() => import("@/pages/payment-success"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/landing" component={LandingPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignUpPage} />
      <Route path="/forgot-password" component={ForgotPasswordPage} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/subscribe" component={Subscribe} />
      <Route path="/payment-success" component={PaymentSuccess} />
      <Route path="/subscription-success" component={PaymentSuccess} />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/analytics" component={AnalyticsPage} />
      <Route path="/admin/treasury" component={TreasuryPage} />
      <Route path="/admin/tournaments" component={TournamentsPage} />
      <Route path="/admin/team" component={TeamManagementPage} />
      <Route path="/admin/team/member/:id" component={MemberProfilePage} />
      <Route path="/admin/payouts" component={AdminPayouts} />
      <Route path="/admin/payroll" component={PayrollPage} />
      <Route path="/admin/payroll-new" component={AdminPayrollNew} />
      <Route path="/admin/invoices" component={InvoicesPage} />
      <Route path="/admin/sponsorships" component={SponsorshipsPage} />
      <Route path="/admin/sponsorships/create" component={SponsorshipCreatePage} />
      <Route path="/admin/my-sponsors" component={MySponsorPage} />
      <Route path="/admin/sponsorship/:id" component={SponsorshipViewPage} />
      <Route path="/admin/sponsorship-details/:id" component={SponsorshipDetailsPage} />
      <Route path="/admin/attendance" component={AttendancePage} />
      <Route path="/admin/messages" component={MessagesPage} />
      <Route path="/admin/reports" component={ReportsPage} />
      <Route path="/admin/contracts" component={AdminContracts} />
      <Route path="/admin/my-contracts" component={AdminMyContractsPage} />
      <Route path="/admin/contracts/create" component={ContractCreate} />
      <Route path="/admin/contract-renew/:id" component={ContractRenew} />
      <Route path="/admin/contract-details/:id" component={ContractDetailsPage} />
      <Route path="/contract/:id" component={ContractView} />
      <Route path="/admin/goals" component={AdminGoals} />
      <Route path="/admin/goals/overview" component={AdminGoalsOverview} />
      <Route path="/admin/goals/create" component={AdminGoalCreate} />
      <Route path="/admin/goals/:id" component={AdminGoalView} />
      <Route path="/admin/goals/:id/edit" component={AdminGoalCreate} />
      <Route path="/admin/goals/verification-queue" component={AdminGoalVerificationQueue} />
      <Route path="/admin/my-goals" component={AdminMyGoals} />
      <Route path="/admin/notifications" component={AdminNotificationsPage} />
      <Route path="/admin/invites" component={AdminInvitesPage} />
      <Route path="/admin/awards" component={AdminAwards} />
      <Route path="/admin/settings" component={SettingsPage} />
      
      {/* Member Routes */}
      <Route path="/member/dashboard" component={MemberDashboard} />
      <Route path="/member/analytics" component={MemberAnalytics} />
      <Route path="/member/invoices" component={MemberInvoices} />
      <Route path="/member/payments" component={MemberPayments} />
      <Route path="/member/activity" component={MemberActivity} />
      <Route path="/member/payouts" component={MemberPayouts} />
      <Route path="/member/payout-requests" component={MemberPayoutRequests} />
      <Route path="/member/attendance" component={MemberAttendance} />
      <Route path="/member/profile" component={MemberProfile} />
      <Route path="/member/contracts" component={MemberContracts} />
      <Route path="/member/goals" component={MemberGoals} />
      <Route path="/member/goals/dashboard" component={MemberGoalsDashboard} />
      <Route path="/member/goals/:id" component={MemberGoalView} />
      <Route path="/member/offers" component={MemberOffersContracts} />
      <Route path="/member/sponsorships" component={MemberSponsorships} />
      <Route path="/member/activity-log" component={MemberActivityLog} />
      <Route path="/member/notifications" component={MemberNotificationsPage} />
      <Route path="/member/requests" component={MemberRequestsPage} />
      <Route path="/member/awards" component={MemberAwards} />
      <Route path="/member/settings" component={MemberSettings} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ChunkErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AccessibilityProvider>
          <ToastProvider>
            <TooltipProvider>
              {/* Skip Links for Keyboard Navigation - Only real targets */}
              <SkipLinks 
                links={[
                  { href: '#main-content', label: 'Skip to main content' }
                ]}
              />
              
              {/* Live Region for Screen Reader Announcements */}
              <LiveRegion id="global-announcements" />
              
              <Toaster />
              <Suspense fallback={<LoadingScreen />}>
                <main id="main-content" role="main" tabIndex={-1}>
                  <Router />
                </main>
              </Suspense>
            </TooltipProvider>
          </ToastProvider>
        </AccessibilityProvider>
      </QueryClientProvider>
    </ChunkErrorBoundary>
  );
}

export default App;
