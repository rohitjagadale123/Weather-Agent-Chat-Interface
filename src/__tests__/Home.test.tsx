import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "../pages/Index";

const queryClient = new QueryClient();
const renderWithClient = (ui: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
};

test("renders theme toggle and clear chat buttons", () => {
  renderWithClient(<Home />);

  const themeToggleButton = screen.getByRole("button", {
    name: /toggle theme/i,
  });
  const clearChatButton = screen.getByRole("button", { name: /clear chat/i });

  expect(themeToggleButton).toBeInTheDocument();
  expect(clearChatButton).toBeInTheDocument();
});

test("renders message input and send button", () => {
  renderWithClient(<Home />);

  const messageInput = screen.getByRole("textbox", { name: /message input/i });
  const sendButton = screen.getByRole("button", { name: /send message/i });

  expect(messageInput).toBeInTheDocument();
  expect(sendButton).toBeInTheDocument();
});

test("typing in textarea updates value", () => {
  renderWithClient(<Home />);

  const messageInput = screen.getByRole("textbox", { name: /message input/i });
  fireEvent.change(messageInput, { target: { value: "Hello Chat" } });

  expect(messageInput).toHaveValue("Hello Chat");
});

test("clicking send adds user message to chat", async () => {
  renderWithClient(<Home />);

  const messageInput = screen.getByRole("textbox", { name: /message input/i });
  const sendButton = screen.getByRole("button", { name: /send message/i });

  fireEvent.change(messageInput, { target: { value: "Hello Chat" } });
  fireEvent.click(sendButton);

  await waitFor(() => {
    const userMessage = screen.getByText("Hello Chat");
    expect(userMessage).toBeInTheDocument();
  });
});

test("clicking clear chat removes messages", async () => {
  renderWithClient(<Home />);

  const messageInput = screen.getByRole("textbox", { name: /message input/i });
  const sendButton = screen.getByRole("button", { name: /send message/i });
  const clearChatButton = screen.getByRole("button", { name: /clear chat/i });

  fireEvent.change(messageInput, { target: { value: "Hello" } });
  fireEvent.click(sendButton);

  await waitFor(() => {
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  fireEvent.click(clearChatButton);

  await waitFor(() => {
    expect(screen.queryByText("Hello")).not.toBeInTheDocument();
  });
});
