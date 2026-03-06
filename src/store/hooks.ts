import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './index'
import { addToast } from './toast/toastSlice'

export const useAppDispatch = () => useDispatch<AppDispatch>()

export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector(selector)

export function useToast() {
  const dispatch = useAppDispatch()
  return {
    success: (message: string) => dispatch(addToast({ message, type: 'success' })),
    error: (message: string) => dispatch(addToast({ message, type: 'error' })),
  }
}
