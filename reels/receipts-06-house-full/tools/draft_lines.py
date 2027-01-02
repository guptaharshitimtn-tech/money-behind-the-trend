import json
def C(cap,say=None,**k): return dict(cap=cap,say=say or cap.replace('*',''),**k)
H='hi'
L=[
[C("*Rohit Sharma’s* 300th ODI.","Rohit Sharma's three hundredth O D I.",gap=.25),C("*Sold out.*",gap=.4)],
[C("Online, *28,000* tickets.","Online, twenty eight thousand tickets.",gap=.18),C("The stadium holds *68,000.*","The stadium holds sixty eight thousand.",gap=.35)],
[C("So *who gets the rest?*",gap=.35),C("For this match, *we don’t know.*",gap=.35)],
[C("For Cuttack, on Christmas Eve, *we do.*",gap=.35)],
[C("*42,000* seats.","Forty two thousand seats.",gap=.2),C("Only *2,000* sold online.","Only two thousand, sold online.",gap=.4)],
[C("At the counters, fans *queued all night.*",gap=.25),C("Police swung *lathis.*","Police swung laathees.",gap=.45)],
[C("And *17,000* seats?","And seventeen thousand seats?",gap=.25),C("Kept for *passes* and official arrangements.",gap=.35)],
[C("*Four seats in every ten.*",gap=.45)],
[C("Seats worth at least *₹1.2 crore.*","Seats worth at least one point two crore rupees.",gap=.3),C("Some *may be* for police and sponsors. Fair.",gap=.4)],
[C("But the *BCCI’s own rulebook* | says: free tickets,","But the B C C I's own rulebook says, free tickets,",gap=.1),C("*ten percent,* maximum.",gap=.25),C("And they must be *disclosed.*",gap=.45)],
[C("So *how many were free?*",gap=.25),C("The association is *yet to reply.*",gap=.25),C("Someone has now *filed an RTI.*","Someone has now filed an R T I.",gap=.45)],
[C("But in Bengaluru, | one *MLA* said this about IPL tickets:","But in Bengaluru, one M L A said this about I P L tickets:",gap=.25),C("“We are *VIPs.*","We are V I Ps.",gap=.2),C("We can’t go *in the queue.”*","We can't go in the queue.",gap=.5)],
[C("*Aap* line mein.","आप लाइन में।",lang=H,gap=.3),C("Woh *box* mein.","वो बॉक्स में।",lang=H,gap=.55)],
[C("Feels unfair? *Any fan* | can complain to the *BCCI’s Ombudsman.*","Feels unfair? Any fan can complain to the B C C I's ombudsman.",gap=.45)],
[C("*House full* tha.","हाउस फुल था।",lang=H,gap=.35),C("Bas *aapke liye.*","बस, आपके लिए।",lang=H,gap=.6)],
[C("Follow the money.",gap=.15),C("Not the headline.",gap=.3)]]
json.dump([{'c':l} for l in L],open('lines.json','w'),ensure_ascii=False)
