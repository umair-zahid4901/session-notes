// DeleteConfirmDialog component - confirmation dialog for deleting notes

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material'
import type { JSX } from "react"

interface DeleteConfirmDialogProps {
  open: boolean
  clientName: string
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteConfirmDialog({
  open,
  clientName,
  onConfirm,
  onCancel,
}: DeleteConfirmDialogProps): JSX.Element {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>Delete Session Note</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete this session note for {clientName}?
          This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="primary">
          Cancel
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
