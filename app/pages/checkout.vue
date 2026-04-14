<template>
    <div class="checkout-wrapper">
        <h4 class="section-title">Checkout</h4>
        <div class="flex flex-row sm:flex-col md:flex-row lg:flex-row">
            <div class="checkout-wrapper">
                <div class="checkout-form">
                    <p>Indirizzo di consegna.</p>
                    <div class="checkout-label">
                        <label for="Provincia">Provincia:</label>
                        <input class="checkout-input" type="text" id="Provincia" placeholder="Provincia" />
                    </div>
                    
                    <div class="checkout-label">
                        <label for="city">Città:</label>
                        <input class="checkout-input" type="text" id="city" placeholder="Città" />
                    </div>

                    <div class="checkout-label">
                        <label for="postalCode">CAP:</label>
                        <input class="checkout-input" type="text" id="postalCode" placeholder="CAP" /> 
                    </div>

                    <div class="checkout-label">
                        <label for="street">Via:</label>
                        <input class="checkout-input" type="text" id="street" placeholder="Via" />
                    </div>

                    <div class="checkout-label">
                        <label for="number">Numero civico:</label>
                        <input class="checkout-input" type="text" id="number" placeholder="Numero civico" />
                    </div>
                </div>

            </div>
            <div class="checkout-wrapper">
                <div class="checkout-form">
                    <p>Dati della carta di credito.</p>
                    <div class="checkout-label">
                        <label for="cardNumber">Numero Carta:</label>
                        <input class="checkout-input" type="text" id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    
                    <div class="checkout-label py-2">
                        <label for="owner">Intestatario:</label>
                        <input class="checkout-input" type="text" id="owner" placeholder="Nome e Cognome" />
                    </div>

                    <div class="flex flex-row gap-2 py-2">
                        <div class="checkout-label">
                            <label for="expiryDate">Data di Scadenza:</label>
                            <input class="checkout-input w-full" type="text" id="expiryDate" placeholder="MM/AA" />
                        </div>
                        <div class="flex flex-col checkout-label">
                            <label for="cvv">CVV:</label>
                            <input class="checkout-input w-1/2" type="text" id="cvv" placeholder="123" />
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
        <NuxtLink to="/thank-you"><Button @click="confirmOrder" class="default-btn mt-4">Conferma Ordine</Button></NuxtLink>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const confirmOrder = async () => {
    const token = localStorage.getItem('token')

  if (!token) {
    return router.push('/login')
  }

  try {

    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`  // Passa il token nell'header
      },
      body: JSON.stringify({  })
    })

    const refreshedToken = response.headers.get('x-refreshed-token')
    if (refreshedToken) {
      localStorage.setItem('token', refreshedToken)
    }

    if (response.ok) {
      console.log('Comprato')
    } else {
      console.error('Errore nell\'aggiungere al carrello')
    }
  } catch (error) {
    console.error('Errore nella richiesta:', error)
  }
}
</script>
