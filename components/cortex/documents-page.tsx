"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Upload,
  FilePlus,
  FileCheck,
  FileText,
  File,
  FileSpreadsheet,
  Filter,
  ChevronDown,
  Grid3X3,
  List,
  MoreHorizontal,
  Clock,
  User,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  Calendar,
  ListChecks,
  MessageSquare,
  Send,
  Eye,
  Download,
  Trash2,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

// Types
type DocumentStatus = "new" | "in_progress" | "pending_approval" | "approved" | "needs_revision" | "archived"
type DocumentType = "contract" | "proposal" | "invoice" | "act" | "report"

interface Document {
  id: string
  title: string
  type: DocumentType
  status: DocumentStatus
  updatedAt: string
  owner: string
  ownerInitials: string
  linkedTask?: string
  linkedTaskId?: string
  linkedMeeting?: string
  linkedMeetingId?: string
  extractedData?: {
    client?: string
    amount?: string
    deadline?: string
    paymentTerms?: string
    contactPerson?: string
  }
  aiRecommendation?: string
  approvalStatus?: string
  commentsCount?: number
}

// Labels using Unicode escapes for Cyrillic
const LABELS = {
  documents: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
  subtitle: "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B, \u0448\u0430\u0431\u043B\u043E\u043D\u044B, \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 AI-\u0430\u043D\u0430\u043B\u0438\u0437 \u0432 \u043E\u0434\u043D\u043E\u043C \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435",
  uploadDocument: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442",
  createFromTemplate: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0443",
  approval: "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435",
  search: "\u041F\u043E\u0438\u0441\u043A \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432...",
  status: "\u0421\u0442\u0430\u0442\u0443\u0441",
  docType: "\u0422\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
  tags: "\u0422\u0435\u0433\u0438",
  sort: "\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430",
  newestFirst: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u043E\u0432\u044B\u0435",
  byDate: "\u041F\u043E \u0434\u0430\u0442\u0435",
  byStatus: "\u041F\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0443",
  byType: "\u041F\u043E \u0442\u0438\u043F\u0443",
  all: "\u0412\u0441\u0435",
  aiForDocument: "AI \u043F\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0443",
  extractedData: "\u0418\u0437\u0432\u043B\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",
  whatCanDo: "\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C",
  aiRecommendation: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u044F AI",
  linkedWork: "\u0421\u0432\u044F\u0437\u0430\u043D\u043E \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439",
  generateSummary: "\u0421\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C summary",
  highlightRisks: "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0440\u0438\u0441\u043A\u0438",
  prepareResponse: "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442",
  createTask: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443",
  sendForApproval: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435",
  checkTemplate: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
  task: "\u0417\u0430\u0434\u0430\u0447\u0430",
  meeting: "\u0412\u0441\u0442\u0440\u0435\u0447\u0430",
  comments: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438",
  approvalLabel: "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435",
  noDocuments: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
  noDocumentsHint: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u043F\u0435\u0440\u0432\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u044B\u0439 \u043F\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0443",
  noResults: "\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B",
  noResultsHint: "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441 \u0438\u043B\u0438 \u0444\u0438\u043B\u044C\u0442\u0440\u044B",
  selectDocument: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442",
  selectDocumentHint: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C AI-\u0430\u043D\u0430\u043B\u0438\u0437 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
  upload: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C",
  cancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
  create: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442",
  send: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
  documentName: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
  addFile: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0444\u0430\u0439\u043B",
  comment: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439",
  linkToTask: "\u0421\u0432\u044F\u0437\u0430\u0442\u044C \u0441 \u0437\u0430\u0434\u0430\u0447\u0435\u0439",
  sendToAI: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 AI-\u0430\u043D\u0430\u043B\u0438\u0437",
  template: "\u0428\u0430\u0431\u043B\u043E\u043D",
  client: "\u041A\u043B\u0438\u0435\u043D\u0442",
  useTaskData: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0437 \u0437\u0430\u0434\u0430\u0447\u0438",
  useMeetingData: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0437 \u0432\u0441\u0442\u0440\u0435\u0447\u0438",
  recipient: "\u041A\u043E\u043C\u0443 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
  priority: "\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442",
  deadline: "\u0421\u0440\u043E\u043A \u043E\u0442\u0432\u0435\u0442\u0430",
  createFromTemplateTitle: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0443",
  approvalTitle: "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
  awaitingResponse: "\u043E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0432\u0435\u0442",
}

// Status labels
const STATUS_LABELS: Record<DocumentStatus, string> = {
  new: "\u041D\u043E\u0432\u044B\u0439",
  in_progress: "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435",
  pending_approval: "\u041D\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0438",
  approved: "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D",
  needs_revision: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0438",
  archived: "\u0410\u0440\u0445\u0438\u0432",
}

// Document type labels
const TYPE_LABELS: Record<DocumentType, string> = {
  contract: "\u0414\u043E\u0433\u043E\u0432\u043E\u0440",
  proposal: "\u041A\u043E\u043C\u043C\u0435\u0440\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435",
  invoice: "\u0421\u0447\u0435\u0442",
  act: "\u0410\u043A\u0442",
  report: "\u041E\u0442\u0447\u0435\u0442",
}

// Mock documents
const mockDocuments: Document[] = [
  {
    id: "1",
    title: "\u041A\u043E\u043C\u043C\u0435\u0440\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u2014 \u041A\u043B\u0438\u0435\u043D\u0442 \u0410\u043B\u044C\u0444\u0430",
    type: "proposal",
    status: "pending_approval",
    updatedAt: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F, 14:32",
    owner: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u0418.",
    ownerInitials: "\u0410\u0418",
    linkedTask: "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u041A\u041F \u0434\u043B\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
    linkedTaskId: "1",
    linkedMeeting: "\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u043C \u2014 \u0441\u0442\u0430\u0442\u0443\u0441 \u0432\u043D\u0435\u0434\u0440\u0435\u043D\u0438\u044F",
    linkedMeetingId: "1",
    extractedData: {
      client: "\u041E\u041E\u041E \u0410\u043B\u044C\u0444\u0430",
      amount: "250 000 \u20BD",
      deadline: "30 \u0434\u043D\u0435\u0439",
      paymentTerms: "\u043F\u043E\u044D\u0442\u0430\u043F\u043D\u043E",
      contactPerson: "\u0418\u0432\u0430\u043D \u041F\u0435\u0442\u0440\u043E\u0432",
    },
    aiRecommendation: "\u0412 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0441\u0440\u043E\u043A \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0438 \u0441\u0443\u043C\u043C\u0430, \u043D\u043E \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u044B \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F. \u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u0443.",
    approvalStatus: LABELS.awaitingResponse,
    commentsCount: 3,
  },
  {
    id: "2",
    title: "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u043D\u0430 \u0432\u043D\u0435\u0434\u0440\u0435\u043D\u0438\u0435 \u2014 \u041A\u043B\u0438\u0435\u043D\u0442 \u0411\u0435\u0442\u0430",
    type: "contract",
    status: "in_progress",
    updatedAt: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F, 11:15",
    owner: "\u041C\u0430\u0440\u0438\u044F \u041F.",
    ownerInitials: "\u041C\u041F",
    linkedTask: "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
    linkedTaskId: "2",
    extractedData: {
      client: "\u041E\u041E\u041E \u0411\u0435\u0442\u0430",
      amount: "1 200 000 \u20BD",
      deadline: "90 \u0434\u043D\u0435\u0439",
      paymentTerms: "50% \u043F\u0440\u0435\u0434\u043E\u043F\u043B\u0430\u0442\u0430",
      contactPerson: "\u0410\u043D\u043D\u0430 \u0421\u0438\u0434\u043E\u0440\u043E\u0432\u0430",
    },
    commentsCount: 5,
  },
  {
    id: "3",
    title: "\u0421\u0447\u0435\u0442 \u21161045",
    type: "invoice",
    status: "approved",
    updatedAt: "\u0412\u0447\u0435\u0440\u0430",
    owner: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u0418.",
    ownerInitials: "\u0410\u0418",
    extractedData: {
      client: "\u041E\u041E\u041E \u0413\u0430\u043C\u043C\u0430",
      amount: "85 000 \u20BD",
    },
    commentsCount: 0,
  },
  {
    id: "4",
    title: "\u0410\u043A\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442 \u2014 \u043C\u0430\u0440\u0442",
    type: "act",
    status: "new",
    updatedAt: "\u0412\u0447\u0435\u0440\u0430",
    owner: "\u041C\u0430\u0440\u0438\u044F \u041F.",
    ownerInitials: "\u041C\u041F",
    linkedMeeting: "\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u043F\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044E \u044D\u0442\u0430\u043F\u0430",
    linkedMeetingId: "2",
    extractedData: {
      client: "\u041E\u041E\u041E \u0414\u0435\u043B\u044C\u0442\u0430",
      amount: "320 000 \u20BD",
    },
    aiRecommendation: "\u0410\u043A\u0442 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u0434\u043F\u0438\u0441\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430. \u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435.",
    commentsCount: 1,
  },
  {
    id: "5",
    title: "\u041E\u0442\u0447\u0435\u0442 \u043F\u043E \u043F\u0440\u043E\u0434\u0430\u0436\u0430\u043C \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E",
    type: "report",
    status: "approved",
    updatedAt: "\u041F\u043D",
    owner: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u0418.",
    ownerInitials: "\u0410\u0418",
    commentsCount: 2,
  },
  {
    id: "6",
    title: "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u0430\u0440\u0435\u043D\u0434\u044B \u043E\u0444\u0438\u0441\u0430",
    type: "contract",
    status: "needs_revision",
    updatedAt: "\u041F\u043D",
    owner: "\u041C\u0430\u0440\u0438\u044F \u041F.",
    ownerInitials: "\u041C\u041F",
    aiRecommendation: "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u044B \u043D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0432 \u0443\u0441\u043B\u043E\u0432\u0438\u044F\u0445 \u043E\u043F\u043B\u0430\u0442\u044B. \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u043A\u0430.",
    commentsCount: 4,
  },
]

// Helpers
function getStatusBadge(status: DocumentStatus) {
  const base = "inline-flex items-center h-[18px] px-1.5 text-[9px] font-semibold uppercase tracking-wide rounded-sm whitespace-nowrap"
  
  switch (status) {
    case "new":
      return <span className={cn(base, "bg-primary/15 text-primary")}>{STATUS_LABELS[status]}</span>
    case "in_progress":
      return <span className={cn(base, "bg-chart-2/15 text-chart-2")}>{STATUS_LABELS[status]}</span>
    case "pending_approval":
      return <span className={cn(base, "bg-warning/15 text-warning")}>{STATUS_LABELS[status]}</span>
    case "approved":
      return <span className={cn(base, "bg-success/15 text-success")}>{STATUS_LABELS[status]}</span>
    case "needs_revision":
      return <span className={cn(base, "bg-destructive/15 text-destructive")}>{STATUS_LABELS[status]}</span>
    case "archived":
      return <span className={cn(base, "bg-muted text-muted-foreground")}>{STATUS_LABELS[status]}</span>
    default:
      return null
  }
}

function getTypeIcon(type: DocumentType) {
  switch (type) {
    case "contract":
      return FileText
    case "proposal":
      return File
    case "invoice":
      return FileSpreadsheet
    case "act":
      return FileCheck
    case "report":
      return FileText
    default:
      return File
  }
}

// Main Page Component
export function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(mockDocuments[0])
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [showApprovalModal, setShowApprovalModal] = useState(false)

  // Filter documents
  const filteredDocuments = mockDocuments.filter((doc) => {
    if (searchQuery && !doc.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (statusFilter !== "all" && doc.status !== statusFilter) {
      return false
    }
    if (typeFilter !== "all" && doc.type !== typeFilter) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{LABELS.documents}</h1>
          <p className="text-sm text-muted-foreground/70">{LABELS.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-9"
            onClick={() => setShowApprovalModal(true)}
          >
            <FileCheck className="h-4 w-4 mr-2" />
            {LABELS.approval}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-9"
            onClick={() => setShowTemplateModal(true)}
          >
            <FilePlus className="h-4 w-4 mr-2" />
            {LABELS.createFromTemplate}
          </Button>
          <Button
            size="sm"
            className="h-9 bg-primary hover:bg-primary/90"
            onClick={() => setShowUploadModal(true)}
          >
            <Upload className="h-4 w-4 mr-2" />
            {LABELS.uploadDocument}
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 py-3 rounded-xl bg-card border border-border/60">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/50" />
            <Input
              placeholder={LABELS.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-secondary/40 border-border/40 text-sm"
            />
          </div>

          {/* Status Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-1.5">
                <Filter className="h-3.5 w-3.5" />
                {LABELS.status}
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setStatusFilter("all")}>{LABELS.all}</DropdownMenuItem>
              <DropdownMenuSeparator />
              {Object.entries(STATUS_LABELS).map(([key, label]) => (
                <DropdownMenuItem key={key} onClick={() => setStatusFilter(key)}>
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Type Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-1.5">
                {LABELS.docType}
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setTypeFilter("all")}>{LABELS.all}</DropdownMenuItem>
              <DropdownMenuSeparator />
              {Object.entries(TYPE_LABELS).map(([key, label]) => (
                <DropdownMenuItem key={key} onClick={() => setTypeFilter(key)}>
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          {/* Sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-1.5">
                {LABELS.sort}
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSortBy("newest")}>{LABELS.newestFirst}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("date")}>{LABELS.byDate}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("status")}>{LABELS.byStatus}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("type")}>{LABELS.byType}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Switcher */}
          <div className="flex items-center rounded-lg border border-border/60 p-0.5">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
        {/* Document List */}
        <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
          {filteredDocuments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              {searchQuery || statusFilter !== "all" || typeFilter !== "all" ? (
                <>
                  <FileText className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">{LABELS.noResults}</p>
                  <p className="text-xs text-muted-foreground/60">{LABELS.noResultsHint}</p>
                </>
              ) : (
                <>
                  <FileText className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">{LABELS.noDocuments}</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">{LABELS.noDocumentsHint}</p>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => setShowUploadModal(true)}>
                      <Upload className="h-4 w-4 mr-2" />
                      {LABELS.uploadDocument}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setShowTemplateModal(true)}>
                      <FilePlus className="h-4 w-4 mr-2" />
                      {LABELS.createFromTemplate}
                    </Button>
                  </div>
                </>
              )}
            </div>
          ) : viewMode === "list" ? (
            <div className="divide-y divide-border/40">
              {filteredDocuments.map((doc) => {
                const TypeIcon = getTypeIcon(doc.type)
                const isSelected = selectedDocument?.id === doc.id
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDocument(doc)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter") setSelectedDocument(doc) }}
                    className={cn(
                      "w-full text-left p-4 hover:bg-secondary/40 transition-colors cursor-pointer select-none",
                      isSelected && "bg-secondary/60"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/60 shrink-0">
                        <TypeIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-[13px] font-medium text-foreground/90 truncate">
                            {doc.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] text-muted-foreground/60">
                          <span>{TYPE_LABELS[doc.type]}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {doc.updatedAt}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {doc.owner}
                          </span>
                          {doc.commentsCount !== undefined && doc.commentsCount > 0 && (
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {doc.commentsCount}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {getStatusBadge(doc.status)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              <span>{"\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C"}</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              <span>{"\u0421\u043A\u0430\u0447\u0430\u0442\u044C"}</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              <span>{"\u0423\u0434\u0430\u043B\u0438\u0442\u044C"}</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 p-4">
              {filteredDocuments.map((doc) => {
                const TypeIcon = getTypeIcon(doc.type)
                const isSelected = selectedDocument?.id === doc.id
                return (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedDocument(doc)}
                    className={cn(
                      "text-left p-4 rounded-lg border border-border/40 hover:border-border transition-all",
                      isSelected && "border-primary/50 bg-secondary/40"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/60">
                        <TypeIcon className="h-4 w-4 text-primary" />
                      </div>
                      {getStatusBadge(doc.status)}
                    </div>
                    <p className="text-[13px] font-medium text-foreground/90 line-clamp-2 mb-2">
                      {doc.title}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60">
                      <span>{doc.updatedAt}</span>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                      <span>{doc.owner}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Right AI Panel */}
        <div className="space-y-5">
          {selectedDocument ? (
            <>
              {/* Document Header */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15">
                      {(() => {
                        const TypeIcon = getTypeIcon(selectedDocument.type)
                        return <TypeIcon className="h-5 w-5 text-primary" />
                      })()}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-foreground/90 line-clamp-1">
                        {selectedDocument.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground/60">
                        {TYPE_LABELS[selectedDocument.type]}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelectedDocument(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {getStatusBadge(selectedDocument.status)}
                  {selectedDocument.approvalStatus && (
                    <Badge variant="outline" className="text-[10px] h-[18px]">
                      {selectedDocument.approvalStatus}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Extracted Data */}
              {selectedDocument.extractedData && (
                <div className="rounded-xl bg-card border border-border/60 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="h-4 w-4 text-ai" />
                    <h3 className="text-[13px] font-semibold text-foreground">{LABELS.extractedData}</h3>
                  </div>
                  <div className="space-y-2.5">
                    {selectedDocument.extractedData.client && (
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-muted-foreground/70">{LABELS.client}:</span>
                        <span className="font-medium text-foreground/90">{selectedDocument.extractedData.client}</span>
                      </div>
                    )}
                    {selectedDocument.extractedData.amount && (
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-muted-foreground/70">{"\u0421\u0443\u043C\u043C\u0430"}:</span>
                        <span className="font-medium text-foreground/90">{selectedDocument.extractedData.amount}</span>
                      </div>
                    )}
                    {selectedDocument.extractedData.deadline && (
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-muted-foreground/70">{"\u0421\u0440\u043E\u043A \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F"}:</span>
                        <span className="font-medium text-foreground/90">{selectedDocument.extractedData.deadline}</span>
                      </div>
                    )}
                    {selectedDocument.extractedData.paymentTerms && (
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-muted-foreground/70">{"\u0424\u043E\u0440\u043C\u0430\u0442 \u043E\u043F\u043B\u0430\u0442\u044B"}:</span>
                        <span className="font-medium text-foreground/90">{selectedDocument.extractedData.paymentTerms}</span>
                      </div>
                    )}
                    {selectedDocument.extractedData.contactPerson && (
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-muted-foreground/70">{"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u043E\u0435 \u043B\u0438\u0446\u043E"}:</span>
                        <span className="font-medium text-foreground/90">{selectedDocument.extractedData.contactPerson}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* AI Actions */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">{LABELS.whatCanDo}</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="h-9 text-xs justify-start">
                    <Sparkles className="h-3.5 w-3.5 mr-2 text-ai" />
                    Summary
                  </Button>
                  <Button variant="outline" size="sm" className="h-9 text-xs justify-start">
                    <AlertCircle className="h-3.5 w-3.5 mr-2 text-warning" />
                    {LABELS.highlightRisks}
                  </Button>
                  <Button variant="outline" size="sm" className="h-9 text-xs justify-start">
                    <MessageSquare className="h-3.5 w-3.5 mr-2" />
                    {LABELS.prepareResponse}
                  </Button>
                  <Button variant="outline" size="sm" className="h-9 text-xs justify-start">
                    <ListChecks className="h-3.5 w-3.5 mr-2" />
                    {LABELS.createTask}
                  </Button>
                  <Button variant="outline" size="sm" className="h-9 text-xs justify-start col-span-2">
                    <Send className="h-3.5 w-3.5 mr-2" />
                    {LABELS.sendForApproval}
                  </Button>
                </div>
              </div>

              {/* AI Recommendation */}
              {selectedDocument.aiRecommendation && (
                <div className="rounded-xl bg-ai/8 border border-ai/15 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-4 w-4 text-ai" />
                    <h3 className="text-[13px] font-semibold text-ai">{LABELS.aiRecommendation}</h3>
                  </div>
                  <p className="text-[12px] text-foreground/80 leading-relaxed mb-4">
                    {selectedDocument.aiRecommendation}
                  </p>
                  <Button size="sm" className="h-8 text-xs bg-ai/90 hover:bg-ai text-ai-foreground">
                    {LABELS.checkTemplate}
                  </Button>
                </div>
              )}

              {/* Linked Work */}
              {(selectedDocument.linkedTask || selectedDocument.linkedMeeting || selectedDocument.commentsCount) && (
                <div className="rounded-xl bg-card border border-border/60 p-5">
                  <h3 className="text-[13px] font-semibold text-foreground mb-4">{LABELS.linkedWork}</h3>
                  <div className="space-y-2.5">
                    {selectedDocument.linkedTask && (
                      <Link
                        href={`/tasks/${selectedDocument.linkedTaskId}`}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <ListChecks className="h-4 w-4 text-primary shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-muted-foreground/60">{LABELS.task}:</p>
                          <p className="text-[12px] font-medium text-foreground/90 truncate">{selectedDocument.linkedTask}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground/40" />
                      </Link>
                    )}
                    {selectedDocument.linkedMeeting && (
                      <Link
                        href={`/meetings/result/${selectedDocument.linkedMeetingId}`}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <Calendar className="h-4 w-4 text-success shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-muted-foreground/60">{LABELS.meeting}:</p>
                          <p className="text-[12px] font-medium text-foreground/90 truncate">{selectedDocument.linkedMeeting}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground/40" />
                      </Link>
                    )}
                    {selectedDocument.commentsCount !== undefined && selectedDocument.commentsCount > 0 && (
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30">
                        <MessageSquare className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                        <p className="text-[12px] text-foreground/80">
                          {LABELS.comments}: {selectedDocument.commentsCount}
                        </p>
                      </div>
                    )}
                    {selectedDocument.approvalStatus && (
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-warning/10">
                        <Clock className="h-4 w-4 text-warning shrink-0" />
                        <p className="text-[12px] text-foreground/80">
                          {LABELS.approvalLabel}: {selectedDocument.approvalStatus}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-card border border-border/60 p-8 flex flex-col items-center justify-center text-center">
              <Sparkles className="h-10 w-10 text-muted-foreground/30 mb-4" />
              <p className="text-sm font-medium text-foreground/80 mb-1">{LABELS.selectDocument}</p>
              <p className="text-xs text-muted-foreground/60">{LABELS.selectDocumentHint}</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              {LABELS.uploadDocument}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.documentName}</Label>
              <Input placeholder={"\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u0441 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u043C"} className="h-9" />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.docType}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F"} />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TYPE_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.addFile}</Label>
              <div className="flex items-center justify-center h-24 border-2 border-dashed border-border/60 rounded-lg hover:border-primary/40 transition-colors cursor-pointer">
                <div className="text-center">
                  <Plus className="h-6 w-6 text-muted-foreground/50 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground/60">{"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435"}</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.comment}</Label>
              <Textarea placeholder={"\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430..."} className="min-h-[80px] text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.linkToTask}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u041A\u041F \u0434\u043B\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430"}</SelectItem>
                  <SelectItem value="2">{"\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-[13px]">{LABELS.sendToAI}</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-[13px]">{LABELS.sendForApproval}</Label>
              <Switch />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadModal(false)}>{LABELS.cancel}</Button>
            <Button onClick={() => setShowUploadModal(false)}>{LABELS.upload}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Template Modal */}
      <Dialog open={showTemplateModal} onOpenChange={setShowTemplateModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FilePlus className="h-5 w-5 text-primary" />
              {LABELS.createFromTemplateTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.docType}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F"} />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TYPE_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.template}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{"\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440"}</SelectItem>
                  <SelectItem value="2">{"\u041A\u043E\u043C\u043C\u0435\u0440\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 v2"}</SelectItem>
                  <SelectItem value="3">{"\u0410\u043A\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.client}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{"\u041E\u041E\u041E \u0410\u043B\u044C\u0444\u0430"}</SelectItem>
                  <SelectItem value="2">{"\u041E\u041E\u041E \u0411\u0435\u0442\u0430"}</SelectItem>
                  <SelectItem value="3">{"\u041E\u041E\u041E \u0413\u0430\u043C\u043C\u0430"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.comment}</Label>
              <Textarea placeholder={"\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u044F..."} className="min-h-[80px] text-sm" />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-[13px]">{LABELS.useTaskData}</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-[13px]">{LABELS.useMeetingData}</Label>
              <Switch />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTemplateModal(false)}>{LABELS.cancel}</Button>
            <Button onClick={() => setShowTemplateModal(false)}>{LABELS.create}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approval Modal */}
      <Dialog open={showApprovalModal} onOpenChange={setShowApprovalModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-primary" />
              {LABELS.approvalTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.recipient}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u0443\u044E\u0449\u0435\u0433\u043E"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{"\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u0418."}</SelectItem>
                  <SelectItem value="2">{"\u041C\u0430\u0440\u0438\u044F \u041F."}</SelectItem>
                  <SelectItem value="3">{"\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442\u0434\u0435\u043B\u0430"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.comment}</Label>
              <Textarea placeholder={"\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u043A \u0437\u0430\u043F\u0440\u043E\u0441\u0443..."} className="min-h-[80px] text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.priority}</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">{"\u0412\u044B\u0441\u043E\u043A\u0438\u0439"}</SelectItem>
                  <SelectItem value="medium">{"\u0421\u0440\u0435\u0434\u043D\u0438\u0439"}</SelectItem>
                  <SelectItem value="low">{"\u041D\u0438\u0437\u043A\u0438\u0439"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">{LABELS.deadline}</Label>
              <Input type="date" className="h-9" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApprovalModal(false)}>{LABELS.cancel}</Button>
            <Button onClick={() => setShowApprovalModal(false)}>{LABELS.send}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
