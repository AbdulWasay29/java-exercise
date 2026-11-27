package info5153.case_study.server;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class RoutingController {

    @RequestMapping({ "/vendors", "/products", "/generator", "/viewer", "/purchase-orders" })
    public String index() {
        return "forward:/index.html";
    }
}
