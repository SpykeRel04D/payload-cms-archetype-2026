import {
  Bell,
  CalendarCog,
  CheckCircle,
  ChevronRight,
  FileText,
  HelpCircle,
  Home,
  Info,
  LayoutGrid,
  Lightbulb,
  ListCheck,
  MessageCircle,
  Monitor,
  Paperclip,
  Pin,
  Settings,
  User,
  Video,
  WalletCards,
  X,
} from 'lucide-react'
import Image from 'next/image'

import BellAlert from '@/assets/bell-alert.svg'
import Dentistry from '@/assets/dentistry.svg'
import ListFilterPlus from '@/assets/list-filter-plus.svg'
import MedicalInformation from '@/assets/medical-information.svg'

export const renderIcon = (icon: string, className = '') => {
  if (icon) {
    switch (icon) {
      case 'none':
        return null
      case 'Home':
        return <Home className={className} size={16} />
      case 'Bell':
        return <Bell className={className} size={16} />
      case 'Settings':
        return <Settings className={className} size={16} />
      case 'CircleHelp':
        return <HelpCircle className={className} size={16} />
      case 'Info':
        return <Info className={className} size={16} />
      case 'User':
        return <User className={className} size={16} />
      case 'WalletCards':
        return <WalletCards className={className} size={16} />
      case 'CalendarCog':
        return <CalendarCog className={className} size={16} />
      case 'CircleCheckBig':
        return <CheckCircle className={className} size={16} />
      case 'FileText':
        return <FileText className={className} size={16} />
      case 'Paperclip':
        return <Paperclip className={className} size={16} />
      case 'MessageCircleMore':
        return <MessageCircle className={className} size={16} />
      case 'Video':
        return <Video className={className} size={16} />
      case 'Lightbulb':
        return <Lightbulb className={className} size={16} />
      case 'LayoutGrid':
        return <LayoutGrid className={className} size={16} />
      case 'ListCheck':
        return <ListCheck className={className} size={16} />
      case 'Monitor':
        return <Monitor className={className} size={16} />
      case 'Dentistry':
        return (
          <Image
            src={Dentistry}
            alt="Dentistry"
            width={16}
            height={16}
            className={`h-4 w-4 ${className}`}
            style={{ minWidth: '16px', minHeight: '16px' }}
          />
        )
      case 'MedicalInformation':
        return (
          <Image
            src={MedicalInformation}
            alt="MedicalInformation"
            width={16}
            height={16}
            className={`h-4 w-4 ${className}`}
            style={{ minWidth: '16px', minHeight: '16px' }}
          />
        )
      case 'BellDot':
        return (
          <Image
            src={BellAlert}
            alt="BellDot"
            width={16}
            height={16}
            className={`h-4 w-4 ${className}`}
            style={{ minWidth: '16px', minHeight: '16px' }}
          />
        )
      case 'ListFilterPlus':
        return (
          <Image
            src={ListFilterPlus}
            alt="ListFilterPlus"
            width={16}
            height={16}
            className={`h-4 w-4 ${className}`}
            style={{ minWidth: '16px', minHeight: '16px' }}
          />
        )
      case 'ChevronRight':
        return <ChevronRight className={className} size={16} />
      case 'Pin':
        return <Pin className={className} size={16} />
      case 'Close':
        return <X className={className} size={16} />
      default:
        return null
    }
  }
}
