import prisma from '@/lib/client'
import { verifyWebhook } from '@clerk/nextjs/webhooks'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  console.log("Webhook received")
  try {
    const evt = await verifyWebhook(req)

    if (evt.type === 'user.created') {
      try {
        await prisma.user.create({
          data: {
            id: evt.data.id,
            username: (evt.data.username || ''),
            avatarUrl: (evt.data.image_url || '/profile_icon.svg'),
            email: evt.data.email_addresses[0].email_address,
            createdAt: new Date(evt.data.created_at),
            name: evt.data.first_name,
            surname: evt.data.last_name,
            coverUrl: (evt.data.image_url || '/profile_cover.avif')
          }
        })
      } catch (error) {
        console.error("Error creating user", error)
        return new Response("Error creating user", { status: 500 })
      }
    }

    if (evt.type === 'user.updated') {
      try {
        console.log("Updating user")
        await prisma.user.update({
          where: { id: evt.data.id },
          data: {
            id: evt.data.id,
            username: JSON.stringify(evt.data.username),
            avatarUrl: JSON.stringify(evt.data.image_url || '/profile_icon.svg'),
            email: evt.data.email_addresses[0].email_address,
            createdAt: new Date(evt.data.created_at),
            name: evt.data.first_name,
            surname: evt.data.last_name,
            coverUrl: JSON.stringify(evt.data.image_url || '/profile_cover.avif')
          }
        })
      } catch (error) {
        console.error("Error updating user", error)
        return new Response("Error updating user", { status: 500 })
      }
    }

    return new Response('Webhook received', { status: 200 })

  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error verifying webhook', { status: 400 })
  }
}



// Do something with payload
// For this guide, log payload to console


// const { id } = evt.data
// console.log(`Received webhook with ID ${id} and event type of ${evt.type}`)
// console.log('Webhook payload:', evt.data)

