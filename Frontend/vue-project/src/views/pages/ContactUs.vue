<template>
  <div class="contact-container">
    <h1 class="display-4 text-center mb-4">Contact Us</h1>
    <div class="content-layout">
      <!-- Contact Form Section -->
      <div class="contact-form shadow-sm p-4 rounded">
        <h2>Send Us a Message</h2>
        <form @submit.prevent="prepareMailtoLink">
          <div class="form-group">
            <label for="name">Name:</label>
            <input type="text" id="name" v-model="contact.name" required>
          </div>
          <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" v-model="contact.email" required>
          </div>
          <div class="form-group">
            <label for="message">Message:</label>
            <textarea id="message" v-model="contact.message" rows="4" required></textarea>
          </div>
          <a :href="mailtoLink" class="submit-button" @click="resetForm">Send Message</a>
        </form>
      </div>

      <!-- Contact Information Section -->
      <div class="contact-info shadow-sm p-4 rounded">
        <h2>Contact Information</h2>
        <p><strong>Phone:</strong> <a :href="whatsappLink">+447467156818 (WhatsApp)</a></p>
        <p><strong>Email:</strong> <a href="mailto:rayancharaf.5054@gmail.com">rayancharaf.5054@gmail.com</a></p>
        <p><strong>Address:</strong> Oxford Road, Manchester, United Kingdom</p>
        <!-- Location set as MMU as an example -->
        <h2>Visit Us</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2377.990320797729!2d-2.2375957!3d53.4742705!2m3!1f0!2f0!3f0!3m2!1i1024!1i768!4f13.1!3m3!1m2!1s0x487bb1fe0280b41d%3A0xb2e3f21ec1b09ed9!2sManchester%20Metropolitan%20University!5e0!3m2!1sen!2suk!4v1681058266111!5m2!1sen!2suk"
          width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy">
        </iframe>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactUs',
  data() {
    return {
      contact: {
        name: '',
        email: '',
        message: ''
      }
    };
  },
  computed: {
    mailtoLink() {
      // Create a mailto link with the entered details
      const subject = `Message from ${encodeURIComponent(this.contact.name)}`;
      const body = `Name: ${encodeURIComponent(this.contact.name)}\nEmail: ${encodeURIComponent(this.contact.email)}\n\n${encodeURIComponent(this.contact.message)}`;
      return `mailto:rayancharaf.5054@gmail.com?subject=${subject}&body=${body}`;
    },
    whatsappLink() {
      // Generate a WhatsApp link with the phone number
      const phoneNumber = '+447467156818'; 
      return `https://wa.me/${phoneNumber.replace('+', '')}`;
    }
  },
  methods: {
    prepareMailtoLink() {
      alert('Thank you for your message. Please click the button to send it.');
    },
    resetForm() {
      // Reset form fields after clicking the "Send Message" button
      this.contact = { name: '', email: '', message: '' };
    }
  }
};
</script>

<style scoped>
.contact-container {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.content-layout {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
}

.contact-form,
.contact-info {
  flex-basis: 45%;
  margin: 10px;
  background-color: #f9f9f9;
  border: 1px solid #e0e0e0;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.contact-form {
  padding: 20px;
}

.contact-info {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input[type="text"],
input[type="email"],
textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  margin-bottom: 10px;
}

.submit-button {
  display: block;
  text-align: center;
  background-color: #0056b3;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  text-decoration: none;
}

.submit-button:hover {
  background-color: #004494;
}

iframe {
  width: 100%;
  margin-top: 20px;
}
</style>
