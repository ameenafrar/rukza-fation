import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Rukza Fation storefront', () => {
  it('renders the collection with products', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /the collection/i })).toBeInTheDocument()
    expect(screen.getByText('Linen Overshirt')).toBeInTheDocument()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0')
  })

  it('adds items to the bag and updates the count', async () => {
    const user = userEvent.setup()
    render(<App />)

    const addButtons = screen.getAllByRole('button', { name: /add to bag/i })
    await user.click(addButtons[0])
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')

    await user.click(addButtons[3])
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2')

    expect(screen.getByRole('status')).toHaveTextContent(/added to bag/i)
  })

  it('shows the correct subtotal and removes items from the bag', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Linen Overshirt ($128) + Cashmere Knit ($198) = $326
    await user.click(screen.getAllByRole('button', { name: /add to bag/i })[0])
    await user.click(screen.getAllByRole('button', { name: /add to bag/i })[3])

    await user.click(screen.getByRole('button', { name: /open bag/i }))
    expect(screen.getByTestId('cart-subtotal')).toHaveTextContent('$326.00')

    const bag = screen.getByRole('complementary')
    const removeButtons = within(bag).getAllByRole('button', { name: /remove/i })
    await user.click(removeButtons[0])

    expect(screen.getByTestId('cart-subtotal')).toHaveTextContent('$198.00')
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')
  })
})
