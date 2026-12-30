import { render, screen, cleanup } from "@testing-library/react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import ToolReviews from "../ToolReviews";
const { result } = vi.hoisted(() => ({ result: vi.fn() }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null }) }));
vi.mock("@/integrations/supabase/client", () => ({supabase:{from:()=>({select:()=>({eq:()=>({order:()=>({limit:result})})})})}}));
afterEach(cleanup);
const mount=()=>render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}><MemoryRouter initialEntries={['/merge']}><ToolReviews /></MemoryRouter></QueryClientProvider>);
describe('authentic review display',()=>{
 it('does not invent a zero-review result when the service fails',async()=>{
  result.mockResolvedValue({data:null,error:new Error('unavailable')});mount();
  await screen.findByText('Reviews are temporarily unavailable');
  expect(screen.queryByText('No reviews yet')).not.toBeInTheDocument();
 });
 it('does not display aggregate rating stars without a submitted review',async()=>{
  result.mockResolvedValue({data:[],error:null});mount();
  await screen.findByText('No reviews yet');
  expect(screen.queryByLabelText('Rating')).not.toBeInTheDocument();
 });
 it('displays the submitted review rather than a sample testimonial',async()=>{
  result.mockResolvedValue({data:[{id:'r1',user_id:'u1',display_name:'Test reviewer',rating:4,comment:'Test feedback',created_at:'2026-12-29'}],error:null});mount();
  await screen.findByText('Test feedback');
  expect(screen.getByText('4.0 · 1 loaded review')).toBeInTheDocument();
 });
});
