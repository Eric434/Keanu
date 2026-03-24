import { NextResponse } from 'next/server'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { event_id, full_name, email, ticket_type, quantity, total_amount } = body

    if (!event_id || !full_name || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await pool.connect()

    const result = await client.query(
      `INSERT INTO ticket_registrations (event_id, full_name, email, ticket_type, quantity, total_amount, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'confirmed')
       RETURNING *`,
      [event_id, full_name, email, ticket_type || 'general', quantity || 1, total_amount || 0]
    )

    await client.query(
      'UPDATE events SET tickets_sold = tickets_sold + $1 WHERE id = $2',
      [quantity || 1, event_id]
    )

    client.release()
    return NextResponse.json({ success: true, registration: result.rows[0] })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({ error: 'Failed to register' }, { status: 500 })
  }
}
