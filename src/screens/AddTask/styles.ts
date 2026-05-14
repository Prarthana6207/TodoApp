import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#22C7BE',
  },
  header: {
    paddingTop: 56,
    paddingBottom: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: '#061017',
  },
  headerRightSpace: {
    width: 32,
    height: 32,
  },
  headerTitle: {
    fontSize: 24,
    color: '#061017',
    fontWeight: '700',
  },
  content: {
    flex: 1,
    backgroundColor: '#111218',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 24,
  },
  label: {
    color: '#D0D3DA',
    fontSize: 15,
    marginBottom: 8,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  addButton: {
    marginTop: 'auto',
  },
});
