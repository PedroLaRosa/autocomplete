// less v710 (Homebrew less.rb and the gwsw/less NEWS "versions 704 and 710" release;
// v711-v714 are betas, 2026-12-04). Source: less.nro.VER, opttbl.c and less.hlp at
// gwsw/less tag v710. macOS ships an older less (581.2 on macOS 15, 668 on macOS 26),
// so options added since then need a newer build such as Homebrew's.
// Left out: "+cmd"/"++cmd" initial commands, "-<n>" window size, the "-+" reset
// prefix, the undocumented --old-bot and the test-build-only --tty.
const completionSpec: Fig.Spec = {
  name: "less",
  description: "Display the contents of a file in a terminal",
  args: {
    isVariadic: true,
    template: "filepaths",
  },
  options: [
    {
      name: ["-?", "--help"],
      description:
        'This option displays a summary of the commands accepted by less (the same as the h command).  (Depending on how your shell interprets the question mark, it may be necessary to quote the question mark, thus: "-\\?")',
    },
    {
      name: ["-a", "--search-skip-screen"],
      description: `By default, forward searches start at the top of the displayed
screen and backwards searches start at the bottom of the
displayed screen (except for repeated searches invoked by the n
or N commands, which start after or before the "target" line
respectively; see the -j option for more about the target line).
The -a option causes forward searches to instead start at the
bottom of the screen and backward searches to start at the top
of the screen, thus skipping all lines displayed on the screen`,
    },
    {
      name: ["-A", "--SEARCH-SKIP-SCREEN"],
      description: `Causes all forward searches (not just non-repeated searches) to
start just after the target line, and all backward searches to
start just before the target line.  Thus, forward searches will
skip part of the displayed screen (from the first line up to and
including the target line).  Similarly backwards searches will
skip the displayed screen from the last line up to and including
the target line.  This was the default behavior in less versions
prior to 441`,
    },
    {
      name: ["-b", "--buffers"],
      args: { name: "n" },
      description: `Specifies the amount of buffer space less will use for each
file, in units of kilobytes (1024 bytes).  By default 64 KB of
buffer space is used for each file (unless the file is a pipe;
see the -B option).  The -b option specifies instead that n
kilobytes of buffer space should be used for each file.  If n is
-1, buffer space is unlimited; that is, the entire file can be
read into memory`,
    },
    {
      name: ["-B", "--auto-buffers"],
      description: `By default, when data is read from a pipe, buffers are allocated
automatically as needed.  If a large amount of data is read from
the pipe, this can cause a large amount of memory to be
allocated.  The -B option disables this automatic allocation of
buffers for pipes, so that only 64 KB (or the amount of space
specified by the -b option) is used for the pipe.  Warning: use
of -B can result in erroneous display, since only the most
recently viewed part of the piped data is kept in memory; any
earlier data is lost.  Lost characters are displayed as question
marks`,
    },
    {
      name: ["-c", "--clear-screen"],
      description: `Causes full screen repaints to be painted from the top line
down.  By default, full screen repaints are done by scrolling
from the bottom of the screen`,
    },
    {
      name: ["-C", "--CLEAR-SCREEN"],
      description: "Same as -c, for compatibility with older versions of less",
    },
    {
      name: ["-d", "--dumb"],
      description: `The -d option suppresses the error message normally displayed if
the terminal is dumb; that is, lacks some important capability,
such as the ability to clear the screen or scroll backward.  The
-d option does not otherwise change the behavior of less on a
dumb terminal`,
    },
    {
      name: ["-D", "--color"],
      args: { name: "xcolor" },
      description: `Changes the color of different parts of the displayed text.  x
is a single character which selects the type of text whose color
is being set:
B      Binary characters.
C      Control characters.
E      Errors and informational messages.
H      Header lines and columns, set via the --header option.
J      Target line when highlighted via --hilite-target.
M      Mark letters in the status column.
N      Line numbers enabled via the -N option.
O      OSC 8 hyperlinks.
P      Prompts.
R      The rscroll character.
S      Search results.
T      The tilde lines displayed after the end of the file or
before the beginning of the file.
W      The highlight enabled via the -w option.
1-5    The text in a search result which matches the first
through fifth parenthesized sub-pattern.  Sub-pattern coloring
works only if less is built with one of the regular expression
libraries posix, pcre, or pcre2.
d      Bold text.
k      Blinking text.
s      Standout text.
u      Underlined text.
The uppercase letters and digits can be used only when the
--use-color option is enabled.  When text color is specified by
both an uppercase letter and a lowercase letter, the uppercase
letter takes precedence.  For example, error messages are
normally displayed as standout text.  So if both "s" and "E" are
given a color, the "E" color applies to error messages, and the
"s" color applies to other standout text.  The lowercase letters
refer to bold and underline text formed by overstriking with
backspaces (see the -U option) and to non-content text (such as
line numbers and prompts), but not to text formatted using ANSI
escape sequences with the -R option (on MS-DOS and Windows the
lowercase letters affect those too, unless -Da is given).
A lowercase letter may be followed by a + to indicate that the
normal format change and the specified color should both be
used.  For example, -Dug displays underlined text as green
without underlining; the green color has replaced the usual
underline formatting.  But -Du+g displays underlined text as
both green and in underlined format.
color is either a 4-bit color string or an 8-bit color string:
A 4-bit color string is one or two characters, where the first
character specifies the foreground color and the second
specifies the background color as follows:
b      Blue
c      Cyan
g      Green
k      Black
m      Magenta
r      Red
w      White
y      Yellow
The corresponding uppercase letter denotes a brighter shade of
the color.  For example, -DNGk displays line numbers as bright
green text on a black background, and -DEbR displays error
messages as blue text on a bright red background.  If either
character is a "-" or is omitted, the corresponding color is set
to that of normal text.
An 8-bit color string is one or two decimal integers separated
by a dot, where the first integer specifies the foreground color
and the second specifies the background color.  Each integer is
a value between 0 and 255 inclusive which selects a "CSI 38;5"
color value (an SGR escape sequence
<https://en.wikipedia.org/wiki/ANSI_escape_code#SGR>).  If
either integer is a "-" or is omitted, the corresponding color
is set to that of normal text.
A 4-bit or 8-bit color string may be followed by one or more of
the following characters to set text attributes in addition to
the color.
s or ~ Standout (reverse video)
u or _ Underline
d or * Bold
l or & Blinking`,
    },
    {
      name: ["-e", "--quit-at-eof"],
      description: `Causes less to automatically exit the second time it reaches
end-of-file.  By default, the only way to exit less is via the
"q" command`,
    },
    {
      name: ["-E", "--QUIT-AT-EOF"],
      description: `Causes less to automatically exit the first time it reaches end-
of-file`,
    },
    {
      name: ["-f", "--force"],
      description: `Forces non-regular files to be opened.  (A non-regular file is a
directory or a device special file.)  Also suppresses the
warning message when a binary file is opened.  By default, less
will refuse to open non-regular files.  Note that some operating
systems will not allow directories to be read, even if -f is
set`,
    },
    {
      name: ["-F", "--quit-if-one-screen"],
      description: `Causes less to automatically exit if the entire file can be
displayed on the first screen.  Also see the description of the
LESS_SHELL_LINES environment variable below`,
    },
    {
      name: ["-g", "--hilite-search"],
      description: `Normally, less will highlight ALL strings which match the last
search command.  The -g option changes this behavior to
highlight only the particular string which was found by the last
search command.  This can cause less to run somewhat faster than
the default`,
    },
    {
      name: ["-G", "--HILITE-SEARCH"],
      description: `The -G option suppresses all highlighting of strings found by
search commands`,
    },
    {
      name: ["-h", "--max-back-scroll"],
      args: { name: "n" },
      description: `Specifies a maximum number of lines to scroll backward.  If it
is necessary to scroll backward more than n lines, the screen is
repainted in a forward direction instead.  (If the terminal does
not have the ability to scroll backward, -h0 is implied.)`,
    },
    {
      name: ["-i", "--ignore-case"],
      description: `Causes searches to ignore case; that is, uppercase and lowercase
are considered identical.  This option is ignored if any
uppercase letters appear in the search pattern; in other words,
if a pattern contains uppercase letters, then that search does
not ignore case`,
    },
    {
      name: ["-I", "--IGNORE-CASE"],
      description: `Like -i, but searches ignore case even if the pattern contains
uppercase letters`,
    },
    {
      name: ["-j", "--jump-target"],
      args: { name: "n" },
      description: `Specifies a line on the screen where the "target" line is to be
positioned.  The target line is the line specified by any
command to search for a pattern, jump to a line number, jump to
a file percentage or jump to a tag.  The screen line may be
specified by a number: the top line on the screen is 1, the next
is 2, and so on.  The number may be negative to specify a line
relative to the bottom of the screen: the bottom line on the
screen is -1, the second to the bottom is -2, and so on.
Alternately, the screen line may be specified as a fraction of
the height of the screen, starting with a decimal point: .5 is
in the middle of the screen, .3 is three tenths down from the
first line, and so on.  If the line is specified as a fraction,
the actual line number is recalculated if the terminal window is
resized.  If the --header option is used and the target line
specified by -j would be obscured by the header, the target line
is moved to the first line after the header.
If any form of the -j option is used, repeated forward searches
(invoked with "n" or "N") begin at the line immediately after
the target line, and repeated backward searches begin at the
target line, unless changed by -a or -A.  For example, if "-j4"
is used, the target line is the fourth line on the screen, so
forward searches begin at the fifth line on the screen.  However
nonrepeated searches (invoked with "/" or "?") always begin at
the first or last line on the screen respectively`,
    },
    {
      name: ["-J", "--status-column"],
      description: `Displays a status column at the left edge of the screen.  The
character displayed in the status column may be one of:
>      The line is chopped with the -S option, and the text that
is chopped off beyond the right edge of the screen contains a
match for the current search.
<      The line is horizontally shifted, and the text that is
shifted beyond the left side of the screen contains a match for
the current search.
=      The line is both chopped and shifted, and there are
matches beyond both sides of the screen.
*      There are matches in the visible part of the line but
none to the right or left of it.
a-z, A-Z The line has been marked with the corresponding letter
via the m or M command.
#      The line has been marked by left-clicking it with the
mouse when the --mouse option is in effect`,
    },
    {
      name: ["-k", "--lesskey-file"],
      args: { name: "filename", template: "filepaths" },
      description: `Causes less to open and interpret the named file as a lesskey(5)
binary file.  Multiple -k options may be specified.  If the
LESSKEY or LESSKEY_SYSTEM environment variable is set, or if a
lesskey file is found in a standard place (see KEY BINDINGS), it
is also used as a lesskey file.  Note the warning under
--lesskey-content below`,
    },
    {
      name: "--lesskey-src",
      args: { name: "filename", template: "filepaths" },
      description: `Causes less to open and interpret the named file as a lesskey(5)
source file.  If the LESSKEYIN or LESSKEYIN_SYSTEM environment
variable is set, or if a lesskey source file is found in a
standard place (see KEY BINDINGS), it is also used as a lesskey
source file.  Prior to version 582, the lesskey program needed
to be run to convert a lesskey source file to a lesskey binary
file for less to use.  Newer versions of less read the lesskey
source file directly and ignore the binary file if the source
file exists.  Note the warning under --lesskey-content below`,
    },
    {
      name: "--lesskey-content",
      args: { name: "text" },
      description: `Causes less to interpret the specified text as the contents of a
lesskey(5) source file.  In the text, lesskey lines may be
separated by either newlines as usual, or by semicolons.  A
literal semicolon may be represented by a backslash followed by
a semicolon.
Warning: certain environment variables such as LESS, LESSSECURE,
LESSCHARSET and others, which are used early in startup, cannot
be set in a file specified by a command line option (--lesskey,
--lesskey-src or --lesskey-content).  When using a lesskey file
to set environment variables, it is safer to use the default
lesskey file, or to specify the file using the LESSKEYIN or
LESSKEY_CONTENT environment variables rather than using a
command line option`,
    },
    {
      name: ["-K", "--quit-on-intr"],
      description: `Causes less to exit immediately (with status 2) when an
interrupt character (usually ^C) is typed.  Normally, an
interrupt character causes less to stop whatever it is doing and
return to its command prompt`,
    },
    {
      name: ["-L", "--no-lessopen"],
      description: `Ignore the LESSOPEN environment variable (see the INPUT
PREPROCESSOR section below).  This option can be set from within
less, but it will apply only to files opened subsequently, not
to the file which is currently open`,
    },
    {
      name: ["-m", "--long-prompt"],
      description: `Causes less to prompt verbosely (like more(1)), with the percent
into the file.  By default, less prompts with a colon`,
    },
    {
      name: ["-M", "--LONG-PROMPT"],
      description: "Causes less to prompt even more verbosely than more(1)",
    },
    {
      name: ["-n", "--line-numbers"],
      description: `Suppresses line numbers.  The default (to use line numbers) may
cause less to run more slowly in some cases, especially with a
very large input file.  Using line numbers means: the line
number will be displayed in the verbose prompt and in the =
command, and the v command will pass the current line number to
the editor (see also the discussion of LESSEDIT in PROMPTS
below)`,
    },
    {
      name: ["-N", "--LINE-NUMBERS"],
      description: `Causes a line number to be displayed at the beginning of each
line in the display`,
    },
    {
      name: ["-o", "--log-file"],
      args: { name: "filename", template: "filepaths" },
      description: `Causes less to copy its input to the named file as it is being
viewed.  This applies only when the input file is a pipe, not an
ordinary file.  If the file already exists, less will ask for
confirmation before overwriting it`,
    },
    {
      name: ["-O", "--LOG-FILE"],
      args: { name: "filename", template: "filepaths" },
      description: `The -O option is like -o, but it will overwrite an existing file
without asking for confirmation.
If no log file has been specified, the -o and -O options can be
used from within less to specify a log file.  Without a file
name, they will simply report the name of the log file.  The "s"
command is equivalent to specifying -o from within less`,
    },
    {
      name: ["-p", "--pattern"],
      args: { name: "pattern" },
      description: `The -p option on the command line is equivalent to specifying
+/pattern; that is, it tells less to start at the first
occurrence of pattern in the file`,
    },
    {
      name: ["-P", "--prompt"],
      args: { name: "prompt" },
      description: `Provides a way to tailor the three prompt styles to your own
preference.  This option would normally be put in the LESS
environment variable, rather than being typed in with each less
command.  Such an option must either be the last option in the
LESS variable, or be terminated by a dollar sign.
-Ps    followed by a string changes the default (short) prompt
to that string.
-Pm    changes the medium (-m) prompt.
-PM    changes the long (-M) prompt.
-Ph    changes the prompt for the help screen.
-P=    changes the message printed by the = command.
-Pw    changes the message printed while waiting for data (in
the "F" command).
All prompt strings consist of a sequence of letters and special
escape sequences.  See the section on PROMPTS for more details`,
    },
    {
      name: ["-q", "--quiet", "--silent"],
      description: `Causes moderately "quiet" operation: the terminal bell is not
rung if an attempt is made to scroll past the end of the file or
before the beginning of the file.  If the terminal has a "visual
bell", it is used instead.  The bell will be rung on certain
other errors, such as typing an invalid character.  The default
is to ring the terminal bell in all such cases`,
    },
    {
      name: ["-Q", "--QUIET", "--SILENT"],
      description: `Causes totally "quiet" operation: the terminal bell is never
rung.  If the terminal has a "visual bell", it is used in all
cases where the terminal bell would have been rung`,
    },
    {
      name: ["-r", "--raw-control-chars"],
      description: `Causes "raw" control characters to be displayed.  The default is
to display control characters using the caret notation; for
example, a control-A (octal 001) is displayed as "^A" (with some
exceptions as described under the -U option).  Warning: when the
-r option is used, less cannot keep track of the actual
appearance of the screen (since this depends on how the screen
responds to each type of control character).  Thus, various
display problems may result, such as long lines being split in
the wrong place.
USE OF THE -r OPTION IS DANGEROUS AND IS NOT RECOMMENDED.
The -r option can be set on the command line or via the -
command, but to avoid unintentional use, it cannot be set in a
LESS environment variable.  If -r appears in a LESS environment
variable, it is treated as if it were -R`,
    },
    {
      name: ["-R", "--RAW-CONTROL-CHARS"],
      description: `Like -r, but only a limited set of escape sequences are output
in "raw" form.  Unlike -r, the screen appearance is maintained
correctly.  The sequences which are output raw are:
1. ANSI SGR ("color") sequences
2. OSC 8 hyperlinks
3. Other OSC sequences, if the OSC type number is listed in the
LESSANSIOSCALLOW environment variable
4. OSC sequences starting with a non-standard introductory
character (that is, something other than "]"), if the character
is listed in the LESSANSIOSCCHARS environment variable followed
by an asterisk
ANSI color escape sequences are sequences of the form:
ESC [ ... m
where the "..." is zero or more color specification characters.
Color escape sequences are only supported when the color is
changed within one line, not across lines.  In other words, the
beginning of each line is assumed to be normal (non-colored),
regardless of any escape sequences in previous lines.
You can make less think that characters other than "m" can end
ANSI color escape sequences by setting the environment variable
LESSANSIENDCHARS to the list of characters which can end a color
escape sequence.  And you can make less think that characters
other than the standard ones may appear between the ESC and the
m by setting the environment variable LESSANSIMIDCHARS to the
list of characters which can appear.
OSC sequences are of the form:
ESC ] N ; ... \\7
where the OSC type number N is a decimal integer.  The
terminating sequence may be either a BEL character (\\7) as
above, or the two-character sequence "ESC \\"`,
    },
    {
      name: ["-s", "--squeeze-blank-lines"],
      description: `Causes consecutive blank lines to be squeezed into a single
blank line.  This is useful when viewing nroff(1) output`,
    },
    {
      name: ["-S", "--chop-long-lines"],
      description: `Causes lines longer than the screen width to be chopped
(truncated) rather than wrapped.  That is, the portion of a long
line that does not fit in the screen width is not displayed
until you press RIGHT-ARROW.  The default is to wrap long lines;
that is, display the remainder on the next line.  See also the
--wordwrap option.  While the --header option is active, the -S
option is ignored, and lines longer than the screen width are
truncated`,
    },
    {
      name: ["-t", "--tag"],
      args: { name: "tag" },
      description: `The -t option, followed immediately by a TAG, will edit the file
containing that tag.  For this to work, tag information must be
available; for example, there may be a file in the current
directory called "tags", which was previously built by ctags(1)
or an equivalent command.  If the environment variable
LESSGLOBALTAGS is set, it is taken to be the name of a command
compatible with global(1), and that command is executed to find
the tag.  (See the GNU global home page
<http://www.gnu.org/software/global/global.html>.)  The -t
option may also be specified from within less (using the -
command) as a way of examining a new file.  The command ":t" is
equivalent to specifying -t from within less`,
    },
    {
      name: ["-T", "--tag-file"],
      args: { name: "tagsfile", template: "filepaths" },
      description: 'Specifies a tags file to be used instead of "tags"',
    },
    {
      name: ["-u", "--underline-special"],
      description: `Causes backspaces and carriage returns to be treated as
printable characters; that is, they are sent to the terminal
when they appear in the input`,
    },
    {
      name: ["-U", "--UNDERLINE-SPECIAL"],
      description: `Causes backspaces, tabs, carriage returns and "formatting
characters" (as defined by Unicode) to be treated as control
characters; that is, they are handled as specified by the -r
option.
By default, if neither -u nor -U is given, backspaces which
appear adjacent to an underscore character are treated
specially: the underlined text is displayed using the terminal's
hardware underlining capability.  Also, backspaces which appear
between two identical characters are treated specially: the
overstruck text is printed using the terminal's hardware
boldface capability.  Other backspaces are deleted, along with
the preceding character.  Carriage returns immediately followed
by a newline are deleted.  Other carriage returns are handled as
specified by the -r option.  Unicode formatting characters, such
as the Byte Order Mark, are sent to the terminal.  Text which is
overstruck or underlined can be searched for if neither -u nor
-U is in effect.
See also the --proc-backspace,--proc-tab, and --proc-return
options`,
    },
    {
      name: ["-V", "--version"],
      description: "Displays the version number of less",
    },
    {
      name: ["-w", "--hilite-unread"],
      description: `Temporarily highlights the first "new" line after a movement of
a full page.  The first "new" line is the line immediately
following the line previously at the bottom of the screen.  Also
highlights the target line after a g or p command.  The
highlight is removed at the next command which causes movement.
If the --status-line option is in effect, the entire line (the
width of the screen) is highlighted.  Otherwise, only the text
in the line is highlighted, unless the -J option is in effect,
in which case only the status column is highlighted`,
    },
    {
      name: ["-W", "--HILITE-UNREAD"],
      description: `Like -w, but temporarily highlights the first new line after any
movement command larger than one line`,
    },
    {
      name: ["-x", "--tabs"],
      args: { name: "n,..." },
      description: `Sets tab stops.  If only one n is specified, tab stops are set
at multiples of n.  If multiple values separated by commas are
specified, tab stops are set at those positions, and then
continue with the same spacing as the last two.  Position
numbers are zero-based: the leftmost position is 0, the next is
1, etc.  For example, "-x8,16" is the same as "-x8" and sets
tabs at position 8, 16, 24, 32, etc.  "-x10,14,20" will set tabs
at position 10, 14, 20, 26, 32, etc.  The default for n is 8`,
    },
    {
      name: ["-X", "--no-init"],
      description: `Disables sending the termcap initialization and deinitialization
strings to the terminal.  This is sometimes desirable if
initialization or deinitialization does something unnecessary,
like clearing the screen.  Note that some terminals require the
initialization string for proper operation, so they may not
behave completely correctly when -X is used`,
    },
    {
      name: ["-y", "--max-forw-scroll"],
      args: { name: "n" },
      description: `Specifies a maximum number of lines to scroll forward.  If it is
necessary to scroll forward more than n lines, the screen is
repainted instead.  The -c or -C option may be used to repaint
from the top of the screen if desired.  By default, any forward
movement causes scrolling`,
    },
    {
      name: ["-z", "--window"],
      args: { name: "n" },
      description: `Changes the default scrolling window size to n lines.  The
default is one screenful.  The z and w commands can also be used
to change the window size.  The "z" may be omitted for
compatibility with some versions of more(1).  If the number n is
negative, it indicates n lines less than the current screen
size.  For example, if the screen is 24 lines, -z-4 sets the
scrolling window to 20 lines.  If the screen is later resized to
40 lines, the scrolling window automatically changes to 36
lines`,
    },
    {
      name: ['-"', "--quotes"],
      args: { name: "cc" },
      description: `Changes the filename quoting character.  This may be necessary
if you are trying to name a file which contains both spaces and
quote characters.  Followed by a single character, this changes
the quote character to that character.  Filenames containing a
space should then be surrounded by that character rather than by
double quotes.  Followed by two characters, changes the open
quote to the first character, and the close quote to the second
character.  Filenames containing a space should then be preceded
by the open quote character and followed by the close quote
character.  Note that even after the quote characters are
changed, this option remains -" (a dash followed by a double
quote)`,
    },
    {
      name: ["-~", "--tilde"],
      description: `Normally, lines after end of file are displayed as a single
tilde (~).  This option causes lines after end of file to be
displayed as blank lines`,
    },
    {
      name: ["-#", "--shift"],
      args: { name: "n" },
      description: `Specifies the default number of positions to scroll horizontally
in the RIGHTARROW and LEFTARROW commands.  If the number
specified is zero, it sets the default number of positions to
one half of the screen width.  Alternately, the number may be
specified as a fraction of the width of the screen, starting
with a decimal point: .5 is half of the screen width, .3 is
three tenths of the screen width, and so on.  If the number is
specified as a fraction, the actual number of scroll positions
is recalculated if the terminal window is resized`,
    },
    {
      name: "--autosave",
      args: {
        name: "actions",
        suggestions: [
          {
            name: "m",
            description:
              "Setting or clearing a mark while --save-marks is in effect",
          },
          { name: "/", description: "Searching" },
          { name: "!", description: "Running a shell command" },
          { name: "*", description: 'Any action; same as "m/!"' },
          {
            name: "-",
            description: "Save the history file only when less exits (default)",
          },
        ],
      },
      description: `Normally, the history file is saved only when less exits.  This
option specifies other actions which will cause the history file
to be saved.  Each action is defined by a single character in
the actions string:
m      Setting or clearing a mark while --save-marks is in
effect.
/      Searching.
!      Running a shell command.
*      Any action; same as "m/!".
Can be set to "-" to specify the default, that only exiting less
will cause the history file to be saved.  Note that, depending
on your shell, if you specify this option on the command line,
the "!" and "*" characters may need to be escaped or quoted`,
    },
    {
      name: "--cmd",
      args: { name: "commands" },
      description: `The specified string is taken to be an initial command to less.
This is similar to specifying "+commands", except that commands
specified by --cmd are not executed if less exits immediately
due to the use of the -E or -F option, while commands specified
by the + option are executed even if less exits immediately`,
    },
    {
      name: "--emouse",
      args: {
        name: "features",
        suggestions: [
          {
            name: "vscroll",
            description: "Mouse wheel moves forward or backward in the file",
          },
          {
            name: "vdrag",
            description:
              "Left-button drag up or down moves forward or backward",
          },
          {
            name: "hscroll",
            description: "Side scroll wheel moves left or right in the file",
          },
          {
            name: "hdrag",
            description: "Left-button drag left or right moves left or right",
          },
          {
            name: "lclick",
            description:
              'Left-click sets the "#" mark or selects/opens an OSC 8 link',
          },
          {
            name: "rclick",
            description: 'Right-click returns to the "#" mark position',
          },
          { name: "scroll", description: 'Same as "vscroll,hscroll"' },
          { name: "drag", description: 'Same as "vdrag,hdrag"' },
          { name: "hmove", description: 'Same as "hscroll,hdrag"' },
          { name: "vmove", description: 'Same as "vscroll,vdrag"' },
          { name: "move", description: 'Same as "vmove,hmove"' },
          { name: "click", description: 'Same as "lclick,rclick"' },
          { name: "all", description: 'Same as "move,click"' },
          { name: "-", description: "Disable all mouse features" },
        ],
      },
      description: `A comma-separated list of mouse features to enable, selected
from this list:
vscroll Scrolling the mouse wheel down or up moves forward or
backward in the file.  The number of lines to scroll when the
wheel is moved can be set by the --wheel-lines option.  The
--rmouse option reverses the direction of movement.
vdrag  Holding down the left button and dragging up or down
moves forward or backward in the file.
hscroll Scrolling the side scroll wheel left or right moves left
or right in the file.  The number of columns to scroll when the
wheel is moved can be set by the --wheel-lines option.  The
--rmouse option reverses the direction of movement.
hdrag  Holding down the left button and dragging left or right
moves left or right in the file.
lclick Left-clicking sets the "#" mark to the line where the
mouse is clicked.  If a left-click is performed with the mouse
cursor on an OSC 8 hyperlink, the hyperlink is selected as if by
the ^O^N command.  If a left-click is performed with the mouse
cursor on an OSC 8 hyperlink which is already selected, the
hyperlink is opened as if by the ^O^O command.
rclick Right-clicking (or clicking any button other than the
left one) returns to the "#" mark position.
scroll Same as "vscroll,hscroll".
drag   Same as "vdrag,hdrag".
hmove  Same as "hscroll,hdrag".
vmove  Same as "vscroll,vdrag".
move   Same as "vmove,hmove".
click  Same as "lclick,rclick".
all    Same as "move,click".
Each feature name may be abbreviated as long as the abbreviation
is unambiguous.  If features is set to "-", all mouse features
are disabled.  Mouse input works only on terminals which support
X11 mouse reporting, and on Windows`,
    },
    {
      name: "--end-prompt",
      args: { name: "string" },
      description: `Specifies a string which is printed immediately after the prompt
is erased.  As with the --prompt option, the first character of
the string determines which prompt the string will be printed
after ("s" for the short prompt, "m" for the medium prompt, or
"M" for the long prompt).  Special characters in the string are
processed as described in the PROMPTS section, in the same way
as prompts specified by the --prompt option.  If set to a dash
(-), nothing is printed after the prompt is erased.  This option
can be useful if the prompt string has been modified to contain
an escape sequence that puts the terminal in a mode which should
be cleared when the prompt is erased`,
    },
    {
      name: "--exit-follow-on-close",
      description: `When using the "F" command on a pipe, less will automatically
stop waiting for more data when the input side of the pipe is
closed`,
    },
    {
      name: "--file-size",
      description: `If --file-size is specified, less will determine the size of the
file immediately after opening the file.  With this option
enabled, the = command and the long prompt will display the
number of lines in the file.  Normally this is not done, because
it can be slow if the input file is non-seekable (such as a
pipe) and is large`,
    },
    {
      name: "--follow-name",
      description: `Normally, if the input file is renamed while an F command is
executing, less will continue to display the contents of the
original file despite its name change.  If --follow-name is
specified, during an F command less will periodically attempt to
reopen the file by name.  If the reopen succeeds and the file is
a different file from the original (which means that a new file
has been created with the same name as the original (now
renamed) file), less will display the contents of that new file`,
    },
    {
      name: "--form-feed",
      description: `When scrolling forward or backward in the file, stop if a line
beginning with a form feed character (^L) is reached.  This can
be useful when viewing a file which uses form feeds between
pages`,
    },
    {
      name: "--header",
      args: { name: "L,C,N" },
      description: `Sets the number of header lines and columns displayed on the
screen.  The number of header lines is set to L.  If L is 0,
header lines are disabled.  If L is empty or missing, the number
of header lines is unchanged.  The number of header columns is
set to C.  If C is 0, header columns are disabled.  If C is
empty or missing, the number of header columns is unchanged.
The first header line is set to line number N in the file.  If N
is empty or missing, it is taken to be the number of the line
currently displayed in the first line of the screen (if the
--header command has been issued from within less), or 1 (if the
--header option has been given on the command line).  The
special form "--header=-" disables header lines and header
columns, and is equivalent to "--header=0,0".
When L is nonzero, the first L lines at the top of the screen
are replaced with the L lines of the file beginning at line N,
regardless of what part of the file is being viewed.  When
header lines are displayed, any file contents before the header
line cannot be viewed.  When C is nonzero, the first C
characters displayed at the beginning of each line are replaced
with the first C characters of the line, even if the rest of the
line is scrolled horizontally.
While the --header option is active, lines longer than the
screen width are truncated, and the -S option is ignored`,
    },
    {
      name: "--hilite-target",
      description: `Highlights the "target" line, as specified by the -j option.  If
the --status-line option is in effect, the entire line (the
width of the screen) is highlighted.  Otherwise, only the text
in the line is highlighted, unless the -J option is in effect,
in which case only the status column is highlighted`,
    },
    {
      name: "--incsearch",
      description: `Subsequent search commands will be "incremental"; that is, less
will advance to the next line containing the search pattern as
each character of the pattern is typed in`,
    },
    {
      name: "--intr",
      args: { name: "c" },
      description: `Use the character c instead of ^X to interrupt a read when the
"Waiting for data" message is displayed.  c must be an ASCII
character; that is, one with a value between 1 and 127
inclusive.  A caret followed by a single character can be used
to specify a control character`,
    },
    {
      name: "--line-num-width",
      args: { name: "n" },
      description: `Sets the minimum width of the line number field when the -N
option is in effect to n characters.  The default is 7`,
    },
    {
      name: "--match-shift",
      args: { name: "n" },
      description: `When -S is in effect, if a search match is not visible because
it is shifted to the left or right of the currently visible
screen, the text will horizontally shift to ensure that the
search match is visible.  This option selects the column in
which the first character of the search match will be placed
after the shift.  In other words, there will be n characters
visible to the left of the search match.
Alternately, the number may be specified as a fraction of the
width of the screen, starting with a decimal point: .5 is half
of the screen width, .3 is three tenths of the screen width, and
so on.  If the number is specified as a fraction, the actual
number of scroll positions is recalculated if the terminal
window is resized`,
    },
    {
      name: "--modelines",
      args: { name: "n" },
      description: `Before displaying a file, less will read the first n lines to
try to find a vim-compatible modeline.  If n is zero, less does
not try to find modelines.  By using a modeline, the file itself
can specify the tab stops that should be used when viewing it.
A modeline contains, anywhere in the line, a program name ("vi",
"vim", "ex", or "less"), followed by a colon, possibly followed
by the word "set", and finally followed by zero or more option
settings.  If the word "set" is used, option settings are
separated by spaces, and end at the first colon.  If the word
"set" is not used, option settings may be separated by either
spaces or colons.  The word "set" is required if the program
name is "less" but optional if any of the other three names are
used.  If any option setting is of the form "tabstop=n" or
"ts=n", then tab stops are automatically set as if --tabs=n had
been given.  See the --tabs description for acceptable values of
n`,
    },
    {
      name: "--mouse",
      description: `Enabling --mouse is the same as --emouse=vmove,click.  Disabling
--mouse is the same as --emouse=-`,
    },
    {
      name: "--MOUSE",
      description: "Like --mouse with --rmouse",
    },
    {
      name: ["--no-edit-warn", "--no-warn-edit"],
      description: `Don't print a warning message when using the v command on a file
which was opened using a LESSOPEN preprocessor (see the INPUT
PREPROCESSOR section below)`,
    },
    {
      name: "--no-keypad",
      description: `Disables sending the keypad initialization and deinitialization
strings to the terminal.  This is sometimes useful if the keypad
strings make the numeric keypad behave in an undesirable manner`,
    },
    {
      name: "--no-histdups",
      description: `This option changes the behavior so that if a search string or
file name is typed in, and the same string is already in the
history list, the existing copy is removed from the history list
before the new one is added.  Thus, a given string will appear
only once in the history list.  Normally, a string may appear
multiple times`,
    },
    {
      name: "--no-number-headers",
      description: `Header lines (defined via the --header option) are not assigned
line numbers.  Line number 1 is assigned to the first line after
any header lines`,
    },
    {
      name: "--no-paste",
      description: `If the terminal supports xterm-compatible "bracketed paste", any
text pasted into less is ignored, except that one line of text
may be pasted into the command line at the bottom of the screen
(search strings, file names, etc).  That is, the first newline
of text pasted into the command line and any text that follows
it is ignored`,
    },
    {
      name: "--no-search-header-lines",
      description: `Searches do not include header lines, but still include header
columns`,
    },
    {
      name: "--no-search-header-columns",
      description: `Searches do not include header columns, but still include header
lines`,
    },
    {
      name: "--no-search-headers",
      description: "Searches do not include header lines or header columns",
    },
    {
      name: "--no-vbell",
      description: "Disables the terminal's visual bell",
    },
    {
      name: "--past-eof",
      description: `Normally, scrolling commands (other than J, K, ESC-SPACE and
ESC-b) stop scrolling when end-of-file is reached scrolling
forward, or beginning-of-file is reached scrolling backward.
This option makes all scrolling commands continue past
end-of-file or beginning-of-file`,
    },
    {
      name: "--proc-backspace",
      description: `If set, backspaces are handled as if neither the -u option nor
the -U option were set.  That is, a backspace adjacent to an
underscore causes text to be displayed in underline mode, and a
backspace between identical characters cause text to be
displayed in boldface mode.  This option overrides the -u and -U
options, so that display of backspaces can be controlled
separate from tabs and carriage returns.  If not set, backspace
display is controlled by the -u and -U options`,
    },
    {
      name: "--PROC-BACKSPACE",
      description: `If set, backspaces are handled as if the -U option were set;
that is backspaces are treated as control characters`,
    },
    {
      name: "--proc-return",
      description: `If set, carriage returns are handled as if neither the -u option
nor the -U option were set.  That is, a carriage return
immediately before a newline is deleted.  This option overrides
the -u and -U options, so that display of carriage returns can
be controlled separate from that of backspaces and tabs.  If not
set, carriage return display is controlled by the -u and -U
options`,
    },
    {
      name: "--PROC-RETURN",
      description: `If set, carriage returns are handled as if the -U option were
set; that is carriage returns are treated as control characters`,
    },
    {
      name: "--proc-tab",
      description: `If set, tabs are handled as if the -U option were not set.  That
is, tabs are expanded to spaces.  This option overrides the -U
option, so that display of tabs can be controlled separate from
that of backspaces and carriage returns.  If not set, tab
display is controlled by the -U option`,
    },
    {
      name: "--PROC-TAB",
      description: `If set, tabs are handled as if the -U option were set; that is
tabs are treated as control characters`,
    },
    {
      name: "--redraw-on-quit",
      description: `When quitting, after sending the terminal deinitialization
string, redraws the entire last screen.  On terminals whose
terminal deinitialization string causes the terminal to switch
from an alternate screen, this makes the last screenful of the
current file remain visible after less has quit`,
    },
    {
      name: "--rmouse",
      description: `Reverses the normal direction of scrolling when mouse scrolling
is enabled via --emouse=vscroll or --emouse=hscroll`,
    },
    {
      name: "--rscroll",
      args: { name: "c" },
      description: `This option changes the character used to mark truncated lines.
It may begin with a two-character attribute indicator like
LESSBINFMT does.  If there is no attribute indicator, standout
is used.  If set to "-", truncated lines are not marked`,
    },
    {
      name: "--save-marks",
      description: `Save marks in the history file, so marks are retained across
different invocations of less`,
    },
    {
      name: "--search-options",
      args: {
        name: "modifiers",
        suggestions: [
          { name: "E", description: "Search multiple files (like ^E)" },
          {
            name: "F",
            description: "Begin at the first line of the first file (like ^F)",
          },
          {
            name: "K",
            description:
              "Highlight matches but keep the current position (like ^K)",
          },
          {
            name: "N",
            description: "Search for lines which do not match (like ^N)",
          },
          {
            name: "R",
            description:
              "Don't interpret regular expression metacharacters (like ^R)",
          },
          { name: "W", description: "Wrap around the current file (like ^W)" },
          { name: "-", description: "Disable all default search modifiers" },
        ],
      },
      description: `Sets default search modifiers.  The value is a string of one or
more of the characters E, F, K, N, R or W.  Setting any of these
has the same effect as typing that control character at the
beginning of every search pattern.  For example, setting
--search-options=W is the same as typing ^W at the beginning of
every pattern.  The value may also contain a digit between 1 and
5, which has the same effect as typing ^S followed by that digit
at the beginning of every search pattern.  The value "-"
disables all default search modifiers`,
    },
    {
      name: "--show-preproc-errors",
      description: `If a LESSOPEN preprocessor produces data, then exits with a
non-zero exit code, less will display a warning`,
    },
    {
      name: "--status-col-width",
      args: { name: "n" },
      description: `Sets the width of the status column when the -J option is in
effect.  The default is 2 characters`,
    },
    {
      name: "--status-line",
      description: `If a line is marked, the entire line (rather than just the
status column) is highlighted.  Also lines highlighted due to
the -w or --hilite-target option will have the entire line
highlighted.  If --use-color is set, the line is colored rather
than highlighted`,
    },
    {
      name: "--use-backslash",
      description: `This option changes the interpretations of options which follow
this one.  After the --use-backslash option, any backslash in an
option string is removed and the following character is taken
literally.  This allows a dollar sign to be included in option
strings`,
    },
    {
      name: "--use-color",
      description: `Enables colored text in various places.  The -D option can be
used to change the colors.  Colored text works only if the
terminal supports ANSI color escape sequences (as defined in
ECMA-48
<https://www.ecma-international.org/publications-and-standards/standards/ecma-48>)`,
    },
    {
      name: "--wheel-lines",
      args: { name: "n" },
      description: `Set the number of lines or columns to scroll when the mouse
wheel is scrolled and the --mouse or --MOUSE option is in
effect.  The default is 1 line or column`,
    },
    {
      name: "--wordwrap",
      description: `When the -S option is not in use, wrap each line at a space or
tab if possible, so that a word is not split between two lines.
The default is to wrap at any character`,
    },
  ],
};

export default completionSpec;
