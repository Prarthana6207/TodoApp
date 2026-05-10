import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalCard: {
    width: '100%',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: '#1C1E25',
    paddingTop: 6,
    paddingVertical: 8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  actionText: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  deleteText: {
    color: '#FF6B6B',
  },
  divider: {
    height: 1,
    backgroundColor: '#2F3441',
  },
  deleteIcon: {
    width: 20,
    height: 20,
    tintColor: '#D0D3DA',
  },
  editIcon: {
    width: 20,
    height: 20,
    tintColor: '#D0D3DA',
  },
});
