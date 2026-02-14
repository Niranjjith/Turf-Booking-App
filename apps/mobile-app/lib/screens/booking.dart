import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../core/network/api_client.dart';

const _timeSlots = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00",
];

const _paymentMethods = [
  ("CASH", "Cash", Icons.money),
  ("UPI", "UPI", Icons.phone_android),
  ("CARD", "Card", Icons.credit_card),
  ("ONLINE", "Online", Icons.payment),
];

class BookingScreen extends StatefulWidget {
  final Map<String, dynamic> turf;

  const BookingScreen({super.key, required this.turf});

  @override
  State<BookingScreen> createState() => _BookingScreenState();
}

class _BookingScreenState extends State<BookingScreen> {
  DateTime _date = DateTime.now();
  String _startTime = "18:00";
  String _paymentMethod = "CASH";
  bool _loading = false;
  String? _error;
  String? _lockedBookingId;
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _phoneController = TextEditingController();

  int get _endHour {
    final h = int.parse(_startTime.split(":")[0]);
    return h + 1;
  }

  String get _endTime => "${_endHour.toString().padLeft(2, "0")}:00";

  int get _amount => (widget.turf["pricePerHour"] as num?)?.toInt() ?? 500;

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then((prefs) {
      _nameController.text = prefs.getString("userName") ?? "";
      _emailController.text = prefs.getString("userEmail") ?? "";
      _phoneController.text = prefs.getString("userPhone") ?? "";
    });
  }

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    super.dispose();
  }

  Future<void> _lockSlot() async {
    final name = _nameController.text.trim();
    final email = _emailController.text.trim();
    if (name.isEmpty || email.isEmpty) {
      setState(() => _error = "Name and email are required");
      return;
    }
    setState(() {
      _error = null;
      _loading = true;
    });
    try {
      final res = await ApiClient.post("/bookings/lock", {
        "turfId": widget.turf["_id"],
        "userName": name,
        "userEmail": email,
        "userPhone": _phoneController.text.trim(),
        "date": "${_date.year}-${_date.month.toString().padLeft(2, "0")}-${_date.day.toString().padLeft(2, "0")}",
        "startTime": _startTime,
        "endTime": _endTime,
      });
      if (!mounted) return;
      setState(() {
        _lockedBookingId = res["_id"];
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.toString().replaceFirst("Exception: ", "");
        _loading = false;
      });
    }
  }

  Future<void> _confirmPayment() async {
    if (_lockedBookingId == null) return;
    setState(() {
      _error = null;
      _loading = true;
    });
    try {
      await ApiClient.post("/bookings/confirm/$_lockedBookingId", {
        "paymentMethod": _paymentMethod,
        "amount": _amount,
      });
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Booking confirmed!"),
          backgroundColor: Color(0xFF10b981),
        ),
      );
      context.go("/home");
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.toString().replaceFirst("Exception: ", "");
        _loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final isPaymentStep = _lockedBookingId != null;

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF0f172a), Color(0xFF1e1b4b), Color(0xFF0f172a)],
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              AppBar(
                backgroundColor: Colors.transparent,
                leading: IconButton(
                  icon: const Icon(Icons.arrow_back_ios),
                  onPressed: () => isPaymentStep ? setState(() => _lockedBookingId = null) : context.pop(),
                ),
                title: Text(
                  widget.turf["name"] ?? "Book Turf",
                  style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
                ),
              ),
              Expanded(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(20),
                  child: isPaymentStep ? _buildPaymentStep() : _buildDateTimeStep(),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDateTimeStep() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: const Color(0xFF1e293b).withValues(alpha: 0.8),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.white.withValues(alpha: 0.06)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text("Booking Person Details", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              const SizedBox(height: 12),
              TextField(
                controller: _nameController,
                decoration: const InputDecoration(labelText: "Full Name", prefixIcon: Icon(Icons.person_outline)),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _emailController,
                keyboardType: TextInputType.emailAddress,
                decoration: const InputDecoration(labelText: "Email", prefixIcon: Icon(Icons.email_outlined)),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _phoneController,
                keyboardType: TextInputType.phone,
                decoration: const InputDecoration(labelText: "Phone", prefixIcon: Icon(Icons.phone_outlined)),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: const Color(0xFF1e293b).withOpacity(0.8),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.white.withOpacity(0.06)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text("Select Date", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              const SizedBox(height: 12),
              InkWell(
                onTap: () async {
                  final d = await showDatePicker(
                    context: context,
                    initialDate: _date,
                    firstDate: DateTime.now(),
                    lastDate: DateTime.now().add(const Duration(days: 90)),
                  );
                  if (d != null) setState(() => _date = d);
                },
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.05),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        "${_date.day}/${_date.month}/${_date.year}",
                        style: const TextStyle(fontSize: 16),
                      ),
                      const Icon(Icons.calendar_today, color: Color(0xFF10b981)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              const Text("Select Time", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _timeSlots.map((t) {
                  final sel = _startTime == t;
                  return ChoiceChip(
                    label: Text(t),
                    selected: sel,
                    onSelected: (v) => setState(() => _startTime = t),
                    selectedColor: const Color(0xFF10b981).withOpacity(0.3),
                  );
                }).toList(),
              ),
              const SizedBox(height: 16),
              Text(
                "₹$_amount / hour • $_startTime – $_endTime",
                style: const TextStyle(
                  fontSize: 14,
                  color: Color(0xFF10b981),
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ),
        if (_error != null) ...[
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.red.withOpacity(0.15),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Row(
              children: [
                const Icon(Icons.error_outline, color: Colors.red, size: 20),
                const SizedBox(width: 8),
                Expanded(child: Text(_error!, style: const TextStyle(color: Colors.red))),
              ],
            ),
          ),
        ],
        const SizedBox(height: 24),
        SizedBox(
          height: 52,
          child: ElevatedButton(
            onPressed: _loading ? null : _lockSlot,
            style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF10b981)),
            child: _loading
                ? const SizedBox(height: 24, width: 24, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Text("Proceed to Payment"),
          ),
        ),
      ],
    );
  }

  Widget _buildPaymentStep() {
    final dateStr = "${_date.day}/${_date.month}/${_date.year}";
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: const Color(0xFF1e293b).withValues(alpha: 0.8),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.white.withValues(alpha: 0.06)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text("Booking Summary", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              const SizedBox(height: 12),
              _summaryRow("Turf", widget.turf["name"] ?? "—"),
              _summaryRow("Date", dateStr),
              _summaryRow("Time", "$_startTime – $_endTime"),
              _summaryRow("Person", _nameController.text),
              _summaryRow("Phone", _phoneController.text.isEmpty ? "—" : _phoneController.text),
            ],
          ),
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: const Color(0xFF1e293b).withOpacity(0.8),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.white.withOpacity(0.06)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text("Payment Method", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              const SizedBox(height: 16),
              ..._paymentMethods.map((m) {
                final id = m.$1, label = m.$2, icon = m.$3;
                final sel = _paymentMethod == id;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: InkWell(
                    onTap: () => setState(() => _paymentMethod = id),
                    borderRadius: BorderRadius.circular(12),
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: sel ? const Color(0xFF10b981).withOpacity(0.15) : Colors.white.withOpacity(0.05),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: sel ? const Color(0xFF10b981) : Colors.transparent),
                      ),
                      child: Row(
                        children: [
                          Icon(icon, color: sel ? const Color(0xFF10b981) : Colors.white70),
                          const SizedBox(width: 12),
                          Text(label, style: TextStyle(fontWeight: sel ? FontWeight.w600 : FontWeight.normal)),
                          if (sel) const Spacer(),
                          if (sel) const Icon(Icons.check_circle, color: Color(0xFF10b981)),
                        ],
                      ),
                    ),
                  ),
                );
              }),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: const Color(0xFF10b981).withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text("Total Amount", style: TextStyle(fontSize: 16)),
                    Text("₹$_amount", style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: Color(0xFF10b981))),
                  ],
                ),
              ),
            ],
          ),
        ),
        if (_error != null) ...[
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: Colors.red.withOpacity(0.15), borderRadius: BorderRadius.circular(10)),
            child: Row(
              children: [
                const Icon(Icons.error_outline, color: Colors.red, size: 20),
                const SizedBox(width: 8),
                Expanded(child: Text(_error!, style: const TextStyle(color: Colors.red))),
              ],
            ),
          ),
        ],
        const SizedBox(height: 24),
        SizedBox(
          height: 52,
          child: ElevatedButton(
            onPressed: _loading ? null : _confirmPayment,
            style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF10b981)),
            child: _loading
                ? const SizedBox(height: 24, width: 24, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Text("Confirm & Pay"),
          ),
        ),
      ],
    );
  }

  Widget _summaryRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(width: 70, child: Text(label, style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 14))),
          Expanded(child: Text(value, style: const TextStyle(fontSize: 14))),
        ],
      ),
    );
  }
}
