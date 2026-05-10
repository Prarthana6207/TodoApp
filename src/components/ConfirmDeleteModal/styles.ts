import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#1C1E25',
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  actions: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    minWidth: 72,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#2A2D38',
    marginRight: 10,
  },
  confirmButton: {
    backgroundColor: '#D9534F',
  },
  cancelText: {
    color: '#D0D3DA',
    fontSize: 14,
    fontWeight: '600',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
