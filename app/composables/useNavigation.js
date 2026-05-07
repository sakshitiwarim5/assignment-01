export const useNavigation = () => {
  const currentView = useState('currentView', () => 'home')

  const setView = (view) => {
    currentView.value = view
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return {
    currentView,
    setView
  }
}
