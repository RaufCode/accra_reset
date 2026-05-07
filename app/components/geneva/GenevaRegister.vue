<template>
    <section class="geneva-register">
        <!-- Background -->
        <div class="geneva-register__bg">
            <img
                src="/geneva-images/acc-bg.png"
                alt=""
                aria-hidden="true"
                fetchpriority="high"
                decoding="async"
                class="geneva-register__bg-img"
            />
        </div>

        <div class="geneva-register__container">
            <!-- Left Side: Logo -->
            <div class="geneva-register__logo-section">
                <div class="geneva-register__logo-wrapper">
                    <img
                        src="/geneva-images/clarion-call-logo.svg"
                        alt="A Geneva Clarion Call"
                        class="geneva-register__logo"
                    />
                </div>
            </div>

            <!-- Right Side: Form -->
            <div class="geneva-register__form-section">
                <div class="geneva-register__glass-panel">
                    <div class="geneva-register__form-header">
                        <h2 class="geneva-register__title">Secure your Seat</h2>
                        <p class="geneva-register__subtitle">
                            Kindly secure your seat before 8th May and your name should be as appears on your passport.
                        </p>
                    </div>

                    <form class="geneva-register__form" @submit.prevent="submitRegistration">
                        <div class="geneva-register__form-row geneva-register__form-row--split">
                            <div class="geneva-register__input-group geneva-register__input-group--title">
                                <select v-model="form.title" class="geneva-register__input geneva-register__input--select" required>
                                    <option value="MR">MR.</option>
                                    <option value="MRS">MRS.</option>
                                    <option value="MS">MS.</option>
                                    <option value="DR">DR.</option>
                                    <option value="PROF">PROF.</option>
                                </select>
                                <div class="geneva-register__select-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                                    </svg>
                                </div>
                            </div>
                            <div class="geneva-register__input-group geneva-register__input-group--first-name">
                                <input v-model="form.firstName" type="text" placeholder="First Name" class="geneva-register__input" required />
                            </div>
                        </div>

                        <div class="geneva-register__form-row">
                            <div class="geneva-register__input-group">
                                <input v-model="form.lastName" type="text" placeholder="Last Name" class="geneva-register__input" required />
                            </div>
                        </div>

                        <div class="geneva-register__form-row">
                            <div class="geneva-register__input-group">
                                <input v-model="form.email" type="email" placeholder="Email" class="geneva-register__input" required />
                            </div>
                        </div>

                        <div class="geneva-register__form-row">
                            <div class="geneva-register__input-group">
                                <input v-model="form.organization" type="text" placeholder="Organization" class="geneva-register__input" required />
                            </div>
                        </div>

                        <div class="geneva-register__form-row">
                            <div class="geneva-register__input-group">
                                <input v-model="form.position" type="text" placeholder="Position" class="geneva-register__input" required />
                            </div>
                        </div>

                        <!-- Success / Error Messages -->
                        <div v-if="submitStatus === 'success'" class="geneva-register__message geneva-register__message--success">
                            Registration successful! You have secured your seat.
                        </div>
                        <div v-if="submitStatus === 'error'" class="geneva-register__message geneva-register__message--error">
                            {{ errorMessage || 'Registration failed. Please try again.' }}
                        </div>

                        <button type="submit" class="geneva-register__submit-btn" :disabled="isSubmitting">
                            {{ isSubmitting ? 'Securing...' : 'Secure seat' }}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl || 'https://staging.afcfta.app'

const form = ref({
    title: 'MR',
    firstName: '',
    lastName: '',
    email: '',
    organization: '',
    position: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null) // null, 'success', 'error'
const errorMessage = ref('')

const submitRegistration = async () => {
    isSubmitting.value = true
    submitStatus.value = null
    errorMessage.value = ''

    const payload = {
        name: `${form.value.title}. ${form.value.firstName} ${form.value.lastName}`.trim(),
        email: form.value.email,
        organisation: form.value.organization,
        notify_emissary: false,
        position: form.value.position
    }

    try {
        // Assume endpoint is /api/event/register based on the user's message
        const response = await $fetch(`${apiBaseUrl}/api/accrareset/register/`, {
            method: 'POST',
            body: payload
        })
        
        submitStatus.value = 'success'
        // Reset form on success
        form.value = {
            title: 'MR',
            firstName: '',
            lastName: '',
            email: '',
            organization: '',
            position: ''
        }
    } catch (error) {
        submitStatus.value = 'error'
        errorMessage.value = error.data?.message || error.message || 'An error occurred'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<style scoped>
.geneva-register {
    position: relative;
    width: 100%;
    min-height: 100vh;
    background-color: #0b0b0b;
    overflow: hidden;
    font-family: 'Montserrat', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Background */
.geneva-register__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.geneva-register__bg-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
}

/* Container */
.geneva-register__container {
    position: relative;
    z-index: 10;
    display: flex;
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 40px;
    align-items: center;
    justify-content: space-between;
}

/* Logo Section */
.geneva-register__logo-section {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
}

.geneva-register__logo-wrapper {
    width: 100%;
    max-width: 408px;
    aspect-ratio: 408 / 227;
}

.geneva-register__logo {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* Form Section */
.geneva-register__form-section {
    flex: 1;
    display: flex;
    justify-content: center;
}

.geneva-register__glass-panel {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 10px;
    padding: 32px 24px;
    width: 100%;
    max-width: 450px;
    display: flex;
    flex-direction: column;
    gap: 32px;
}

.geneva-register__form-header {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: white;
}

.geneva-register__title {
    font-family: var(--font-new-ui-accent);
    font-size: 32px;
    font-weight: 400;
    line-height: normal;
    margin: 0;
}

.geneva-register__subtitle {
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
    margin: 0;
    max-width: 280px;
    opacity: 0.9;
}

/* Form */
.geneva-register__form {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.geneva-register__form-row {
    width: 100%;
}

.geneva-register__form-row--split {
    display: flex;
    gap: 8px;
}

.geneva-register__input-group {
    position: relative;
    width: 100%;
}

.geneva-register__input-group--title {
    flex: 0 0 80px;
}

.geneva-register__input-group--first-name {
    flex: 1;
}

.geneva-register__input {
    width: 100%;
    background: transparent;
    border: 0.8px solid rgba(255, 255, 255, 0.5);
    border-radius: 5px;
    padding: 15px 10px;
    color: white;
    font-family: 'Montserrat', sans-serif;
    font-size: 12px;
    font-weight: 400;
    outline: none;
    transition: all 0.3s ease;
}

.geneva-register__input::placeholder {
    color: rgba(255, 255, 255, 0.5);
}

.geneva-register__input:focus {
    border-color: white;
    background: rgba(255, 255, 255, 0.05);
}

.geneva-register__input--select {
    appearance: none;
    padding-right: 30px;
    cursor: pointer;
}

.geneva-register__input--select option {
    background-color: #0b0b0b;
    color: white;
}

.geneva-register__select-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: white;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Submit Button */
.geneva-register__submit-btn {
    background-color: #00f260;
    color: #00315c;
    border: none;
    border-radius: 5px;
    padding: 15px 20px;
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 600;
    text-transform: capitalize;
    cursor: pointer;
    transition: all 0.3s ease;
    width: max-content;
    margin-top: 8px;
}

.geneva-register__submit-btn:hover {
    background-color: #33ffba;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 242, 96, 0.3);
}

.geneva-register__submit-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

/* Form Messages */
.geneva-register__message {
    padding: 12px 15px;
    border-radius: 5px;
    font-size: 13px;
    font-weight: 500;
    margin-top: 8px;
    line-height: 1.4;
}

.geneva-register__message--success {
    background-color: rgba(0, 242, 96, 0.15);
    border: 1px solid #00f260;
    color: #00f260;
}

.geneva-register__message--error {
    background-color: rgba(255, 77, 79, 0.15);
    border: 1px solid #ff4d4f;
    color: #ff4d4f;
}

/* ==================== */
/* RESPONSIVE DESIGN    */
/* ==================== */

@media (max-width: 1024px) {
    .geneva-register__container {
        flex-direction: column;
        justify-content: center;
        gap: 60px;
        padding: 40px 20px;
    }

    .geneva-register__logo-section {
        width: 100%;
        margin-top: 40px;
    }

    .geneva-register__form-section {
        width: 100%;
    }
}

@media (max-width: 480px) {
    .geneva-register__glass-panel {
        padding: 24px 16px;
    }

    .geneva-register__title {
        font-size: 28px;
    }
}
</style>
