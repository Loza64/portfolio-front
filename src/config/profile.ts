import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=50376263182'

export const profile = {
  name: 'Roberto Loza',
  photoUrl:
    'https://res.cloudinary.com/loza-dev/image/upload/c_fill,g_face,w_156,h_156,f_auto,q_auto/v1798331457/roberto-loza_dzsgsz.jpg',
  resumeUrl:
    'https://drive.google.com/file/d/1gZakMu590inVfqL5i9JxUJpDHRqN9ul_/view?usp=drive_link',
  whatsappUrl: WHATSAPP_URL,
}

export const socialLinks = [
  { label: 'WhatsApp', href: WHATSAPP_URL, icon: FaWhatsapp },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/roberto-loza-257542221/',
    icon: FaLinkedin,
  },
  { label: 'GitHub', href: 'https://github.com/Loza64', icon: FaGithub },
]
