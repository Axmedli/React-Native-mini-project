import { TouchableOpacity } from 'react-native'
import StyledView from '../../components/StyledView'
import StyledText from '../../components/StyledText'
import { useLanguage } from '@/hooks/useLanguage';

const Payment = () => {
  const { i18n, language , setLanguage } = useLanguage()

  return (
    <StyledView >
      <StyledText className='text-xl mx-5 mt-5'>{i18n.t('welcome')}</StyledText>
      <TouchableOpacity onPress={() => {
        setLanguage(language === 'en' ? 'az' : 'en')
      }} className='bg-green-800 py-4 m-5'>
        <StyledText className='text-white text-center'>{i18n.t('language')}</StyledText>
      </TouchableOpacity>
    </StyledView>
  )
}

export default Payment
