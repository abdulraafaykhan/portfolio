import { PythonIcon } from '@/components/icons/tags/python'
import { LangGraphIcon } from '@/components/icons/tags/langgraph'
import { AzureOpenAIIcon } from '@/components/icons/tags/azure-openai'
import { AzureAISearchIcon } from '@/components/icons/tags/azure-ai-search'
import { AzureVideoIndexerIcon } from '@/components/icons/tags/azure-video-indexer'
import { FastAPIIcon } from '@/components/icons/tags/fastapi'
import { UvIcon } from '@/components/icons/tags/uv'
import { YoloV8Icon } from '@/components/icons/tags/yolov8'
import { EasyOCRIcon } from '@/components/icons/tags/easyocr'
import { OpenCVIcon } from '@/components/icons/tags/opencv'
import { PyTorchIcon } from '@/components/icons/tags/pytorch'
import { NumPyIcon } from '@/components/icons/tags/numpy'
import { HuggingFaceIcon } from '@/components/icons/tags/huggingface'
import { NLTKIcon } from '@/components/icons/tags/nltk'
import { PandasIcon } from '@/components/icons/tags/pandas'
import { ScikitLearnIcon } from '@/components/icons/tags/scikit-learn'
import { RAGIcon } from '@/components/icons/tags/rag'
import { JupyterIcon } from '@/components/icons/tags/jupyter'
import { AIIcon } from '@/components/icons/tags/ai'
import { GitHubIcon } from '@/components/icons/github'
import { LinkedInIcon } from '@/components/icons/linkedin'
import { FileTextIcon, MailIcon } from 'lucide-react'
import type { IconComponent } from '@/types'

export const AVATAR = {
  name: 'Abdul Raafay Khan',
  initials: 'ARK'
}

export const LINKS = [
  {
    title: 'GitHub',
    url: 'https://github.com/abdulraafaykhan',
    icon: GitHubIcon
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdul-raafay-khan/',
    icon: LinkedInIcon
  },
  {
    title: 'Email',
    url: 'mailto:khanraafay50@gmail.com',
    icon: MailIcon
  },
  {
    title: 'CV',
    url: 'https://github.com/abdulraafaykhan/resume',
    icon: FileTextIcon
  }
]

export const iconMap: Record<string, IconComponent> = {
  PythonIcon,
  LangGraphIcon,
  AzureOpenAIIcon,
  AzureAISearchIcon,
  AzureVideoIndexerIcon,
  FastAPIIcon,
  UvIcon,
  YoloV8Icon,
  EasyOCRIcon,
  OpenCVIcon,
  PyTorchIcon,
  NumPyIcon,
  HuggingFaceIcon,
  NLTKIcon,
  PandasIcon,
  ScikitLearnIcon,
  RAGIcon,
  JupyterIcon,
  AIIcon
}
