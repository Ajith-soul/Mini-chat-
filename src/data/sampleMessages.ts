import { ChatMessage } from '../types/chat';

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'Ravi',
    englishText: 'Good morning!',
    teluguText: 'శుభోదయం!',
    timestamp: '09:12 AM',
    showTelugu: false,
  },
  {
    id: 'msg-2',
    sender: 'Me',
    englishText: 'How are you?',
    teluguText: 'మీరు ఎలా ఉన్నారు?',
    timestamp: '09:13 AM',
    showTelugu: false,
  },
  {
    id: 'msg-3',
    sender: 'Ravi',
    englishText: 'I am fine, thank you.',
    teluguText: 'నేను బాగున్నాను, ధన్యవాదాలు.',
    timestamp: '09:14 AM',
    showTelugu: false,
  },
  {
    id: 'msg-4',
    sender: 'Ravi',
    englishText: 'Are you coming to the meeting?',
    teluguText: 'మీరు సమావేశానికి వస్తున్నారా?',
    timestamp: '09:15 AM',
    showTelugu: false,
  },
  {
    id: 'msg-5',
    sender: 'Me',
    englishText: 'Yes, I will be there at 10.',
    teluguText: 'అవును, నేను 10 గంటలకు అక్కడ ఉంటాను.',
    timestamp: '09:16 AM',
    showTelugu: false,
  },
];

export function formatCurrentTime(date: Date = new Date()): string {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}
