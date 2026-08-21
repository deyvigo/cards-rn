import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native'

import { BodyFont, ThemeColor } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'

export type ThemedTextInputProps = TextInputProps & {
  themeColor?: ThemeColor
  containerStyle?: StyleProp<ViewStyle>
}
export const ThemedTextInput = ({
  style,
  containerStyle,
  themeColor,
  placeholder,
  value,
  ...rest
}: ThemedTextInputProps) => {
  const theme = useTheme()
  // Android can render the TextInput placeholder in a device-wide custom font instead of the
  // app's, so fake it with a Text overlay that always uses BodyFont.
  const showFakePlaceholder = Platform.OS === 'android' && !!placeholder && !value

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <TextInput
        placeholder={Platform.OS === 'android' ? undefined : placeholder}
        placeholderTextColor={theme.textSecondary}
        value={value}
        style={[
          styles.input,
          { backgroundColor: theme[themeColor ?? 'background'], borderColor: theme.divider, color: theme.text },
          style,
        ]}
        {...rest}
      />
      {showFakePlaceholder && (
        <Text style={[styles.input, styles.fakePlaceholder, { color: theme.textSecondary }]} pointerEvents="none">
          {placeholder}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
  },
  input: {
    height: 54,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderRadius: 999,
    fontFamily: BodyFont.medium,
    fontSize: 15,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  fakePlaceholder: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderColor: 'transparent',
    backgroundColor: 'transparent',
  },
})
