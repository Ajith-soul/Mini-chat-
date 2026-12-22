export interface FlutterSourceFile {
  path: string;
  label: string;
  description: string;
  content: string;
}

export const FLUTTER_PROJECT_FILES: FlutterSourceFile[] = [
  {
    path: 'README.md',
    label: 'README.md',
    description: 'Three-line guide to run the Flutter app on Chrome or Android.',
    content: `Run \`flutter pub get\` in the project folder to fetch dependencies.
Start the app on Chrome with \`flutter run -d chrome\` (or omit \`-d chrome\` for an attached Android device).
All 5 sample messages and English/Telugu translations work completely offline with no API keys.`,
  },
  {
    path: '.gitignore',
    label: '.gitignore',
    description: 'Excludes build folders and local caches from GitHub commits.',
    content: `build/
.dart_tool/
.flutter-plugins
.flutter-plugins-dependencies
.packages
.pub-cache/
.pub/
*.iml
.idea/
.vscode/
.DS_Store`,
  },
  {
    path: 'pubspec.yaml',
    label: 'pubspec.yaml',
    description: 'Minimal Flutter configuration using only the core Material SDK.',
    content: `name: mini_chat
description: A one-screen offline Mini Chat app with English and Telugu translation.
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.3.0 <4.0.0"

dependencies:
  flutter:
    sdk: flutter

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true`,
  },
  {
    path: 'lib/main.dart',
    label: 'main.dart',
    description: 'App entry point managing light and dark ThemeMode state.',
    content: `import 'package:flutter/material.dart';
import 'screens/chat_screen.dart';

void main() {
  runApp(const MiniChatApp());
}

class MiniChatApp extends StatefulWidget {
  const MiniChatApp({super.key});

  @override
  State<MiniChatApp> createState() => _MiniChatAppState();
}

class _MiniChatAppState extends State<MiniChatApp> {
  ThemeMode _themeMode = ThemeMode.light;

  void _toggleTheme() {
    setState(() {
      _themeMode =
          _themeMode == ThemeMode.light ? ThemeMode.dark : ThemeMode.light;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mini Chat',
      debugShowCheckedModeBanner: false,
      themeMode: _themeMode,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0F6B5E),
          brightness: Brightness.light,
        ),
        scaffoldBackgroundColor: const Color(0xFFF4F5F7),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF168071),
          brightness: Brightness.dark,
        ),
        scaffoldBackgroundColor: const Color(0xFF0C1117),
      ),
      home: ChatScreen(
        isDarkMode: _themeMode == ThemeMode.dark,
        onToggleTheme: _toggleTheme,
      ),
    );
  }
}`,
  },
  {
    path: 'lib/models/chat_message.dart',
    label: 'chat_message.dart',
    description: 'Immutable message model storing English, optional Telugu text, and timestamp.',
    content: `class ChatMessage {
  const ChatMessage({
    required this.id,
    required this.sender,
    required this.englishText,
    required this.timestamp,
    this.teluguText,
    this.showTelugu = false,
  });

  final String id;
  final String sender;
  final String englishText;
  final String? teluguText;
  final String timestamp;
  final bool showTelugu;

  bool get isMe => sender == 'Me';

  bool get hasTranslation => teluguText != null && teluguText!.isNotEmpty;

  String get displayedText =>
      showTelugu && hasTranslation ? teluguText! : englishText;

  ChatMessage copyWith({
    bool? showTelugu,
  }) {
    return ChatMessage(
      id: id,
      sender: sender,
      englishText: englishText,
      teluguText: teluguText,
      timestamp: timestamp,
      showTelugu: showTelugu ?? this.showTelugu,
    );
  }
}`,
  },
  {
    path: 'lib/data/sample_messages.dart',
    label: 'sample_messages.dart',
    description: 'Local sample dataset with the 5 English and Telugu messages.',
    content: `import '../models/chat_message.dart';

List<ChatMessage> buildSampleMessages() {
  return const [
    ChatMessage(
      id: 'msg-1',
      sender: 'Ravi',
      englishText: 'Good morning!',
      teluguText: 'శుభోదయం!',
      timestamp: '09:12 AM',
    ),
    ChatMessage(
      id: 'msg-2',
      sender: 'Me',
      englishText: 'How are you?',
      teluguText: 'మీరు ఎలా ఉన్నారు?',
      timestamp: '09:13 AM',
    ),
    ChatMessage(
      id: 'msg-3',
      sender: 'Ravi',
      englishText: 'I am fine, thank you.',
      teluguText: 'నేను బాగున్నాను, ధన్యవాదాలు.',
      timestamp: '09:14 AM',
    ),
    ChatMessage(
      id: 'msg-4',
      sender: 'Ravi',
      englishText: 'Are you coming to the meeting?',
      teluguText: 'మీరు సమావేశానికి వస్తున్నారా?',
      timestamp: '09:15 AM',
    ),
    ChatMessage(
      id: 'msg-5',
      sender: 'Me',
      englishText: 'Yes, I will be there at 10.',
      teluguText: 'అవును, నేను 10 గంటలకు అక్కడ ఉంటాను.',
      timestamp: '09:16 AM',
    ),
  ];
}

String formatCurrentTime(DateTime dateTime) {
  final int hour24 = dateTime.hour;
  final String period = hour24 >= 12 ? 'PM' : 'AM';
  final int hour12 = hour24 % 12 == 0 ? 12 : hour24 % 12;
  final String minute = dateTime.minute.toString().padLeft(2, '0');
  final String hourText = hour12.toString().padLeft(2, '0');
  return '$hourText:$minute $period';
}`,
  },
  {
    path: 'lib/widgets/message_bubble.dart',
    label: 'message_bubble.dart',
    description: 'Small widget for one chat bubble, timestamp, and offline Translate button.',
    content: `import 'package:flutter/material.dart';
import '../models/chat_message.dart';

class MessageBubble extends StatelessWidget {
  const MessageBubble({
    super.key,
    required this.message,
    required this.onToggleTranslate,
  });

  final ChatMessage message;
  final VoidCallback onToggleTranslate;

  @override
  Widget build(BuildContext context) {
    final bool isDark = Theme.of(context).brightness == Brightness.dark;
    final bool isMe = message.isMe;

    final Color bubbleColor = isMe
        ? (isDark ? const Color(0xFF168071) : const Color(0xFF0F6B5E))
        : (isDark ? const Color(0xFF1A232E) : Colors.white);

    final Color textColor = isMe
        ? Colors.white
        : (isDark ? const Color(0xFFEEF2F6) : const Color(0xFF111827));

    final Color borderColor =
        isDark ? const Color(0xFF263241) : const Color(0xFFE4E7EC);

    final Color metaColor =
        isDark ? const Color(0xFF8B98A9) : const Color(0xFF667085);

    final Color actionColor =
        isDark ? const Color(0xFF66D4C2) : const Color(0xFF0F6B5E);

    return Align(
      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
      child: ConstrainedBox(
        constraints: BoxConstraints(
          maxWidth: MediaQuery.sizeOf(context).width * 0.78,
        ),
        child: Column(
          crossAxisAlignment:
              isMe ? CrossAxisAlignment.end : CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              decoration: BoxDecoration(
                color: bubbleColor,
                border: isMe ? null : Border.all(color: borderColor),
                borderRadius: BorderRadius.only(
                  topLeft: const Radius.circular(16),
                  topRight: const Radius.circular(16),
                  bottomLeft: Radius.circular(isMe ? 16 : 4),
                  bottomRight: Radius.circular(isMe ? 4 : 16),
                ),
              ),
              child: Text(
                message.displayedText,
                style: TextStyle(
                  color: textColor,
                  fontSize: 15,
                  height: 1.45,
                ),
              ),
            ),
            const SizedBox(height: 6),
            Wrap(
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 6,
              children: [
                Text(
                  '\${message.sender} · \${message.timestamp}',
                  style: TextStyle(
                    color: metaColor,
                    fontSize: 12,
                  ),
                ),
                if (message.hasTranslation)
                  TextButton.icon(
                    onPressed: onToggleTranslate,
                    style: TextButton.styleFrom(
                      foregroundColor: actionColor,
                      padding: const EdgeInsets.symmetric(
                        horizontal: 6,
                        vertical: 2,
                      ),
                      minimumSize: Size.zero,
                      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                    ),
                    icon: const Icon(Icons.translate, size: 14),
                    label: Text(
                      message.showTelugu ? 'English' : 'Translate',
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}`,
  },
  {
    path: 'lib/widgets/message_input_bar.dart',
    label: 'message_input_bar.dart',
    description: 'Bottom input bar that ignores empty/spaces-only messages and clears after send.',
    content: `import 'package:flutter/material.dart';

class MessageInputBar extends StatefulWidget {
  const MessageInputBar({
    super.key,
    required this.onSendMessage,
  });

  final ValueChanged<String> onSendMessage;

  @override
  State<MessageInputBar> createState() => _MessageInputBarState();
}

class _MessageInputBarState extends State<MessageInputBar> {
  final TextEditingController _controller = TextEditingController();
  bool _canSend = false;

  @override
  void initState() {
    super.initState();
    _controller.addListener(_handleTextChanged);
  }

  void _handleTextChanged() {
    final bool hasText = _controller.text.trim().isNotEmpty;
    if (hasText != _canSend) {
      setState(() => _canSend = hasText);
    }
  }

  void _submit() {
    final String trimmed = _controller.text.trim();
    if (trimmed.isEmpty) return;
    widget.onSendMessage(trimmed);
    _controller.clear();
  }

  @override
  void dispose() {
    _controller.removeListener(_handleTextChanged);
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final bool isDark = Theme.of(context).brightness == Brightness.dark;

    return SafeArea(
      top: false,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: isDark ? const Color(0xFF131A22) : Colors.white,
          border: Border(
            top: BorderSide(
              color: isDark ? const Color(0xFF222D3A) : const Color(0xFFE4E7EC),
            ),
          ),
        ),
        child: Row(
          children: [
            Expanded(
              child: TextField(
                controller: _controller,
                textInputAction: TextInputAction.send,
                onSubmitted: (_) => _submit(),
                decoration: InputDecoration(
                  hintText: 'Write a message...',
                  filled: true,
                  fillColor: isDark
                      ? const Color(0xFF1A232E)
                      : const Color(0xFFF4F5F7),
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 12,
                  ),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide(
                      color: isDark
                          ? const Color(0xFF263241)
                          : const Color(0xFFE4E7EC),
                    ),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide(
                      color: isDark
                          ? const Color(0xFF263241)
                          : const Color(0xFFE4E7EC),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            FilledButton.icon(
              onPressed: _canSend ? _submit : null,
              style: FilledButton.styleFrom(
                minimumSize: const Size(0, 48),
                backgroundColor: isDark
                    ? const Color(0xFF168071)
                    : const Color(0xFF0F6B5E),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              icon: const Icon(Icons.send_rounded, size: 18),
              label: const Text('Send'),
            ),
          ],
        ),
      ),
    );
  }
}`,
  },
  {
    path: 'lib/screens/chat_screen.dart',
    label: 'chat_screen.dart',
    description: 'Main Mini Chat screen managing state, scrolling, translation, and theme toggle.',
    content: `import 'package:flutter/material.dart';
import '../data/sample_messages.dart';
import '../models/chat_message.dart';
import '../widgets/message_bubble.dart';
import '../widgets/message_input_bar.dart';

class ChatScreen extends StatefulWidget {
  const ChatScreen({
    super.key,
    required this.isDarkMode,
    required this.onToggleTheme,
  });

  final bool isDarkMode;
  final VoidCallback onToggleTheme;

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final ScrollController _scrollController = ScrollController();
  late List<ChatMessage> _messages;

  @override
  void initState() {
    super.initState();
    _messages = List<ChatMessage>.from(buildSampleMessages());
  }

  void _sendMessage(String text) {
    final ChatMessage newMessage = ChatMessage(
      id: 'msg-\${DateTime.now().microsecondsSinceEpoch}',
      sender: 'Me',
      englishText: text,
      timestamp: formatCurrentTime(DateTime.now()),
    );

    setState(() {
      _messages.add(newMessage);
    });

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!_scrollController.hasClients) return;
      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 240),
        curve: Curves.easeOutCubic,
      );
    });
  }

  void _toggleTranslation(String messageId) {
    setState(() {
      final int index = _messages.indexWhere((m) => m.id == messageId);
      if (index == -1) return;
      final ChatMessage current = _messages[index];
      _messages[index] = current.copyWith(showTelugu: !current.showTelugu);
    });
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final bool isDark = widget.isDarkMode;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: isDark ? const Color(0xFF131A22) : Colors.white,
        surfaceTintColor: Colors.transparent,
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Mini Chat',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
            ),
            Text(
              'Ravi · \${_messages.length} messages',
              style: TextStyle(
                fontSize: 12,
                color:
                    isDark ? const Color(0xFF8B98A9) : const Color(0xFF667085),
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: isDark ? 'Switch to light theme' : 'Switch to dark theme',
            onPressed: widget.onToggleTheme,
            icon: Icon(
              isDark ? Icons.light_mode_outlined : Icons.dark_mode_outlined,
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView.separated(
              controller: _scrollController,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
              itemCount: _messages.length,
              separatorBuilder: (_, __) => const SizedBox(height: 18),
              itemBuilder: (context, index) {
                final ChatMessage message = _messages[index];
                return MessageBubble(
                  message: message,
                  onToggleTranslate: () => _toggleTranslation(message.id),
                );
              },
            ),
          ),
          MessageInputBar(onSendMessage: _sendMessage),
        ],
      ),
    );
  }
}`,
  },
];
